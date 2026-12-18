import { useEffect, useRef, useState } from 'react'
import heightsUrl from '../../assets/valley/kaimur-elevation.bin?url'
import { farms, months, pictures, valleyCopy as valleyCopyEn } from '../../data/valley.js'
import { valleyCopy as valleyCopyHi } from '../../i18n/hi/home.js'
import { useT } from '../../lib/locale.js'
import { sunAltitude } from '../../lib/kaimurSun.js'
import { canRun3D, whenEngaged } from '../../lib/deviceTier.js'
import useReducedMotion from '../../lib/useReducedMotion.js'

// One camera position and one set of layers per scroll stage. The sections of
// the home page carry data-stage="0".."6"; scrolling blends between them.
//   sat: satellite colour, lines: contours, build: water and roads,
//   net: arcs between places, dots: places
//   narrow: a different camera for phones
// Grow and the year (2 and 6) are placed so that every farm pin is in view.
const STAGES = [
  { eye: [0.26, 0.2, -0.5], at: [-0.02, 0.05, 0.4], sat: 0.1, lines: 1, build: 0, net: 0, dots: 0.9, pic: 'oct', shift: [0.2, 0.02] },
  { eye: [-0.2, 0.34, -0.72], at: [0, 0.02, 0.3], sat: 0.16, lines: 0.9, build: 0, net: 0, dots: 0.4, pic: 'oct', shift: [0, -0.1] },
  { eye: [0.36, 1.07, -1.15], at: [-0.32, 0, 0.07], narrow: { eye: [0.9, 1.1, -1.2], at: [-0.24, 0, 0.01] }, sat: 1, lines: 0, build: 0, net: 0, dots: 0, pic: 'oct', shift: [0.3, 0] },
  { eye: [0.42, 0.5, -0.56], at: [0.06, 0, 0.06], sat: 0.34, lines: 0.28, build: 1, net: 0, dots: 0.3, pic: 'oct', shift: [0.26, 0] },
  { eye: [0.1, 0.5, -0.86], at: [0.06, 0.04, 0.02], sat: 0.1, lines: 0.45, build: 0.6, net: 1, dots: 1, pic: 'oct', shift: [0.26, 0] },
  { eye: [-0.3, 0.86, -0.98], at: [0.02, 0, 0.06], sat: 0.7, lines: 0.14, build: 1, net: 1, dots: 1, pic: 'oct', shift: [0.26, 0] },
  { eye: [0.24, 1.26, -1], at: [-0.31, 0, -0.01], sat: 1, lines: 0, build: 0, net: 0, dots: 0, pic: null, shift: [0.315, 0] },
]
const LABELS = ['Bhabua', 'Mokari', 'Chainpur', 'Bhagwanpur']
const FARMS = farms.map((f) => f.name)

const lerp = (a, b, t) => a + (b - a) * t
const mix3 = (a, b, t) => a.map((x, i) => lerp(x, b[i], t))
const smooth = (t) => t * t * (3 - 2 * t)

const loadImage = (src) => new Promise((done, fail) => {
  const img = new Image()
  img.decoding = 'async'
  img.onload = () => done(img)
  img.onerror = fail
  img.src = src
})

/**
 * The sticky 3D valley behind the opening of the home page. Decorative beyond
 * its label: all content is in the sections that scroll over it.
 *
 * It draws only while on screen. With reduced motion it makes no movement of
 * its own and steps between stages.
 *
 * Until the visitor first moves, touches, scrolls or types, a still of the
 * opening view stands in (public/valley/hero-*.webp, rendered from this scene;
 * see docs/VALLEY.md), so loading the page does not pay for WebGL. On low-end
 * devices, with Save-Data, without WebGL2 or if anything fails to load, the
 * still and then the flat satellite pictures stay.
 */
export default function ValleyStage({ root, month }) {
  const valleyCopy = useT(valleyCopyEn, valleyCopyHi, 'valleyCopy')
  const canvasRef = useRef(null)
  const boxRef = useRef(null)
  const labelRefs = useRef({})
  const monthRef = useRef(month)
  const kickRef = useRef(() => {})
  const reduced = useReducedMotion()
  const [state, setState] = useState(() => (canRun3D() ? 'loading' : 'flat')) // loading | live | flat
  const [pastHero, setPastHero] = useState(false)

  useEffect(() => {
    monthRef.current = month
    kickRef.current()
  }, [month])

  useEffect(() => {
    const canvas = canvasRef.current
    const box = boxRef.current
    const section = root.current
    let scene = null
    let raf = 0
    let dead = false
    let visible = true
    const stops = [...section.querySelectorAll('[data-stage]')]
    const current = { s: null, rain: 0, from: 'oct', to: 'oct', blend: 1, px: 0, py: 0, tx: 0, ty: 0 }
    const loaded = new Set()
    const wanted = new Set()
    let last = 0
    // Slow devices: lower the resolution step by step, then stop the idle
    // animation and draw only when something changes.
    let quality = 1
    let slow = 0
    let frames = 0
    let calm = reduced

    function stageNow() {
      const mid = window.innerHeight * 0.5
      const c = stops.map((el) => {
        const r = el.getBoundingClientRect()
        return r.top + r.height / 2
      })
      if (c[0] >= mid) return 0
      for (let i = 0; i < c.length - 1; i++) {
        if (c[i + 1] >= mid) return i + smooth(Math.min(1, Math.max(0, (mid - c[i]) / (c[i + 1] - c[i]))))
      }
      return c.length - 1
    }

    // No 3D on this device: only track whether the hero is behind us, so the
    // flat picture can follow the year.
    if (!canRun3D()) {
      const onScroll = () => setPastHero(stageNow() > 0.6)
      onScroll()
      window.addEventListener('scroll', onScroll, { passive: true })
      return () => window.removeEventListener('scroll', onScroll)
    }

    const want = (key) => {
      if (wanted.has(key)) return
      wanted.add(key)
      loadImage(window.innerWidth < 1024 ? pictures[key].small : pictures[key].src).then((img) => {
        if (dead || !scene) return
        scene.setPicture(key, img)
        loaded.add(key)
        kick()
      }).catch(() => {})
    }

    const frame = (now) => {
      raf = 0
      if (dead || !scene) return
      const gap = now - last
      const dt = Math.min(0.1, gap / 1000 || 0.016)
      last = now
      frames += 1
      if (!calm && frames > 8 && gap < 2000) {
        slow = gap > 45 ? slow + 1 : Math.max(0, slow - 0.5)
        if (slow > 6) {
          slow = 0
          if (quality > 0.5) {
            quality *= 0.7
            size()
          } else calm = true
        }
      }
      let target = stageNow()
      if (calm) target = Math.round(target)
      current.s = current.s == null || calm ? target : lerp(current.s, target, 1 - Math.exp(-dt * 6))
      const s = current.s
      const i = Math.min(STAGES.length - 2, Math.floor(s))
      const t = s - i
      const A = STAGES[i]
      const B = STAGES[i + 1]
      const m = months[monthRef.current]
      const yearness = Math.max(0, Math.min(1, s - 5))

      want('oct')
      if (s > 4.2) Object.keys(pictures).forEach(want)

      const pic = s > 5.5 ? m.picture : 'oct'
      if (pic !== current.to && loaded.has(pic)) {
        current.from = current.to
        current.to = pic
        current.blend = calm ? 1 : 0
      }
      current.blend = calm ? 1 : Math.min(1, current.blend + dt * 1.6)
      const rainTo = yearness > 0.5 && m.rain > 1.2 ? m.rain / 8.55 : 0
      current.rain = calm ? 0 : lerp(current.rain, rainTo, 1 - Math.exp(-dt * 4))
      current.px = lerp(current.px, current.tx, 1 - Math.exp(-dt * 4))
      current.py = lerp(current.py, current.ty, 1 - Math.exp(-dt * 4))

      const w = box.clientWidth
      const ht = box.clientHeight
      const narrow = w < 1024
      const time = calm ? 0 : now / 1000
      const alt = sunAltitude()
      const day = Math.max(0, Math.min(1, (alt + 6) / 40))
      const camA = (narrow && A.narrow) || A
      const camB = (narrow && B.narrow) || B
      const eye = mix3(camA.eye, camB.eye, t)
      const sway = calm ? 0 : Math.sin(time * 0.12) * 0.035
      eye[0] += sway + current.px * 0.09
      eye[1] += current.py * 0.035
      const sh = mix3(A.shift, B.shift, t)
      const has = loaded.has('oct') ? 1 : 0
      const spots = scene.draw({
        eye,
        at: mix3(camA.at, camB.at, t),
        fov: narrow ? 1.02 : 0.82,
        shiftX: narrow ? 0 : sh[0] * 1.6,
        shiftY: narrow ? (s > 1.5 ? 0.42 : -0.3) : sh[1],
        sat: lerp(A.sat, B.sat, t) * has,
        lines: lerp(A.lines, B.lines, t),
        build: lerp(A.build, B.build, t),
        net: lerp(A.net, B.net, t),
        dots: lerp(A.dots, B.dots, t),
        glow: 1,
        day,
        time,
        scan: calm ? -0.2 : ((time * 0.11) % 2.6) - 1.3,
        rain: current.rain,
        from: current.from,
        to: current.to,
        blend: smooth(current.blend),
      })
      const show = s < 0.7
      // The farms are pinned where all of them can be seen: the Grow view and,
      // where the panel does not cover the map, the year.
      const showFarms = Math.abs(s - 2) < 0.45 || (!narrow && s > 5.6)
      spots.forEach(({ name, x, y, front }) => {
        const el = labelRefs.current[name]
        if (!el) return
        const ok = FARMS.includes(name)
          ? showFarms && front && x > (narrow ? 0.1 : 0.48) && x < (narrow ? 0.9 : 0.95) && y > 0.2 && y < 0.9
          : show && front && x > (narrow ? 0.06 : 0.54) && x < 0.9 && y > 0.12 && y < 0.86
        el.style.opacity = ok ? 1 : 0
        el.style.transform = `translate3d(${(x * w).toFixed(1)}px, ${(y * ht).toFixed(1)}px, 0)`
      })
      setPastHero(s > 0.6)
      if (visible && !document.hidden && !calm) raf = requestAnimationFrame(frame)
    }
    const kick = () => {
      if (!raf && visible && !dead && scene) raf = requestAnimationFrame(frame)
    }
    kickRef.current = kick

    function size() {
      if (!scene) return
      const cap = window.innerWidth < 1024 ? 1.5 : 1.75
      scene.resize(box.clientWidth, box.clientHeight, Math.min(window.devicePixelRatio || 1, cap) * quality)
      kick()
    }
    const move = (e) => {
      if (calm || e.pointerType !== 'mouse') return
      current.tx = e.clientX / window.innerWidth - 0.5
      current.ty = e.clientY / window.innerHeight - 0.5
    }
    const lost = (e) => {
      e.preventDefault()
      scene = null
      setState('flat')
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      kick()
    })
    io.observe(box)
    const ro = new ResizeObserver(size)
    ro.observe(box)
    window.addEventListener('scroll', kick, { passive: true })
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('visibilitychange', kick)
    canvas.addEventListener('webglcontextlost', lost)

    const begin = () => Promise.all([
      fetch(heightsUrl).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error('elevation')))),
      import('./gl.js'),
      import('../../data/kaimurMap.json'),
    ]).then(([buf, { createValley }, map]) => {
      if (dead) return
      scene = createValley(canvas, new Uint16Array(buf), map.default, farms)
      if (!scene) return setState('flat')
      size()
      setState('live')
    }).catch(() => !dead && setState('flat'))
    const stopWaiting = whenEngaged(begin)

    return () => {
      dead = true
      stopWaiting()
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('scroll', kick)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('visibilitychange', kick)
      canvas.removeEventListener('webglcontextlost', lost)
    }
  }, [reduced, root])

  return (
    <div ref={boxRef} role="img" aria-label={valleyCopy.stageAlt} data-valley={state} className="valley-stage">
      <picture>
        <source media="(min-width: 1024px)" srcSet="/valley/hero-wide.webp" />
        <img src="/valley/hero-tall.webp" alt="" fetchPriority="high" decoding="async" className="valley-flat valley-poster" style={{ opacity: state !== 'live' && pastHero ? 0 : 1 }} />
      </picture>
      {state !== 'live' && pastHero && (
        <img src={pictures[state === 'flat' ? months[month].picture : 'oct'].small} alt="" className="valley-flat is-on" />
      )}
      <canvas ref={canvasRef} aria-hidden="true" className={`valley-canvas ${state === 'live' ? 'is-on' : ''}`} />
      <div aria-hidden="true">
        {LABELS.map((n) => (
          <span key={n} ref={(el) => { labelRefs.current[n] = el }} className="valley-label">{n}</span>
        ))}
        {FARMS.map((n) => (
          <span key={n} ref={(el) => { labelRefs.current[n] = el }} className="valley-pin">
            <span><small>{valleyCopy.caption.farm}</small>{n}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
