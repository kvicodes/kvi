// ---------------------------------------------------------------------------
// The Kaimur valley, drawn with plain WebGL2 (no 3D library).
//
// Ground: Copernicus GLO-30 elevation, 256 x 256 over about 36 x 36 km.
// Colour: Sentinel-2 satellite pictures. Lines and places: OpenStreetMap.
// See src/data/valley.js for sources, dates and licences.
//
// World space: x runs east, z runs south, both -1..1 across the area; y is up.
// Heights are exaggerated so the hills read on a screen.
// ---------------------------------------------------------------------------

const N = 256
const LOW = 70
// Edges of the area, and the map projection the data is stored in.
const EAST = [83.42, 83.78]
const NORTH = [24.855, 25.18]
const mercator = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360))
const UNIT_M = 18150 // metres in one world unit
const LIFT = 7.5 // vertical exaggeration

const GROUND_VS = `#version 300 es
layout(location=0) in vec4 a; // u, v, height (m), unused
layout(location=1) in vec2 n;
uniform mat4 uVP; uniform float uLift;
out vec2 vUv; out float vH; out vec3 vW; out vec3 vN;
void main(){
  vUv=a.xy; vH=a.z;
  vec3 p=vec3(a.x*2.-1.,(a.z-${LOW}.)*uLift,a.y*2.-1.);
  vW=p; vN=normalize(vec3(n.x,1.,n.y));
  gl_Position=uVP*vec4(p,1.);
}`

const GROUND_FS = `#version 300 es
precision highp float;
in vec2 vUv; in float vH; in vec3 vW; in vec3 vN;
uniform sampler2D uA,uB; uniform float uBlend,uSat,uLines,uDay,uTime,uScan; uniform vec3 uEye;
out vec4 o;
float line(float v,float w){ float f=fwidth(v); return (1.-smoothstep(f*w*.5,f*w*1.5,abs(fract(v-.5)-.5)))*(1.-smoothstep(.25,.7,f)); }
void main(){
  vec3 bg=vec3(.020,.043,.033);
  vec3 sun=normalize(vec3(-.55,.62,-.45));
  float lit=clamp(dot(normalize(vN),sun),0.,1.);
  float hill=smoothstep(88.,190.,vH);
  vec3 sat=mix(texture(uA,vUv).rgb,texture(uB,vUv).rgb,uBlend);
  sat=pow(sat,vec3(.86))*1.22;
  vec3 base=mix(bg*1.15,vec3(.045,.10,.072),lit*.55+hill*.35);
  vec3 c=mix(base,sat*(.42+.78*lit),uSat);
  float big=line(vH/40.,1.5), fine=line(vH/10.,.9), flat_=line(vH/2.,.8)*(1.-hill);
  vec3 crop=vec3(.66,.94,.42), gold=vec3(.95,.74,.35);
  vec3 ink=mix(crop,gold,smoothstep(150.,380.,vH));
  c+=ink*(big*.85+fine*.34+flat_*.16)*uLines;
  // A slow survey line crossing the valley.
  float s=abs(vW.z-uScan); c+=crop*(exp(-s*s*2600.)*.30+exp(-s*s*60.)*.035)*uLines;
  c*=mix(.82,1.08,uDay);
  float d=length(vW-uEye);
  float fog=smoothstep(1.15,2.9,d);
  float edge=smoothstep(1.,.80,max(abs(vW.x),abs(vW.z)));
  c=mix(bg,c,(1.-fog)*edge);
  o=vec4(c,1.);
}`

const RIBBON_VS = `#version 300 es
layout(location=0) in vec4 a; // x, y, z, distance along the whole set 0..1
layout(location=1) in vec3 b; // side direction x, z, phase
uniform mat4 uVP; uniform vec3 uEye; uniform float uWidth;
out float vT; out float vP; out vec3 vW; out float vS;
void main(){
  float w=uWidth*(.22+length(a.xyz-uEye)*.8);
  vec3 p=a.xyz+vec3(b.x,0.,b.y)*w; vT=a.w; vP=b.z; vW=p; vS=0.;
  gl_Position=uVP*vec4(p,1.);
}`
const RIBBON_FS = `#version 300 es
precision highp float;
in float vT; in float vP; in vec3 vW;
uniform vec3 uColor,uEye; uniform float uShow,uTime,uPulse;
out vec4 o;
void main(){
  if(vT>uShow) discard;
  float pulse=pow(.5+.5*sin(vP*26.-uTime*2.2),14.)*uPulse;
  float fog=1.-smoothstep(1.1,2.6,length(vW-uEye));
  float edge=smoothstep(1.,.85,max(abs(vW.x),abs(vW.z)));
  o=vec4(uColor*(.62+pulse*1.5)*fog*edge*smoothstep(0.,.08,uShow),1.);
}`

const ARC_VS = `#version 300 es
layout(location=0) in vec4 a; // x,y,z,t along arc
layout(location=1) in vec3 b; // phase, -, -
uniform mat4 uVP; out float vT; out float vP;
void main(){ vT=a.w; vP=b.x; gl_Position=uVP*vec4(a.xyz,1.); }`
const ARC_FS = `#version 300 es
precision highp float; in float vT; in float vP; uniform float uShow,uTime; uniform vec3 uColor; out vec4 o;
void main(){
  if(vT>uShow*1.02) discard;
  float h=fract(uTime*.22+vP); float k=exp(-pow((vT-h)*13.,2.));
  o=vec4(uColor*(.34+k*1.9)*step(.001,uShow),1.);
}`

const DOT_VS = `#version 300 es
layout(location=0) in vec4 a; // x,y,z,size
uniform mat4 uVP; uniform float uPx;
void main(){ gl_Position=uVP*vec4(a.xyz,1.); gl_PointSize=clamp(uPx*a.w/gl_Position.w,3.,90.); }`
const DOT_FS = `#version 300 es
precision highp float; uniform vec3 uColor; uniform float uShow; out vec4 o;
void main(){ float r=length(gl_PointCoord-.5)*2.; if(r>1.) discard;
  o=vec4(uColor*(smoothstep(.34,.2,r)+.45*pow(1.-r,2.))*uShow,1.); }`

const RAIN_VS = `#version 300 es
layout(location=0) in vec4 a; // x, z, phase, end (0 or 1)
uniform mat4 uVP; uniform float uTime; out float vA;
void main(){
  float y=fract(a.z-uTime*.55); vA=a.w*.8+.1;
  gl_Position=uVP*vec4(a.x,y*.62+a.w*.028,a.y,1.);
}`
const RAIN_FS = `#version 300 es
precision mediump float; in float vA; uniform float uShow; out vec4 o;
void main(){ o=vec4(vec3(.55,.80,.95)*vA*.5*uShow,1.); }`

/* ---- small matrix helpers (column-major) ---- */
function perspective(fov, aspect, near, far) {
  const f = 1 / Math.tan(fov / 2)
  const k = 1 / (near - far)
  return [f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * k, -1, 0, 0, 2 * far * near * k, 0]
}
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const norm = (a) => {
  const l = Math.hypot(...a) || 1
  return [a[0] / l, a[1] / l, a[2] / l]
}
function lookAt(eye, at) {
  const z = norm(sub(eye, at))
  const x = norm(cross([0, 1, 0], z))
  const y = cross(z, x)
  return [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, eye), -dot(y, eye), -dot(z, eye), 1]
}
function mul(a, b) {
  const o = new Array(16)
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) {
    o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]
  }
  return o
}

function makeProgram(gl, vs, fs) {
  const p = gl.createProgram()
  for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
    const s = gl.createShader(type)
    gl.shaderSource(s, src)
    gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s))
    gl.attachShader(p, s)
  }
  gl.linkProgram(p)
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p))
  const u = {}
  const count = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS)
  for (let i = 0; i < count; i++) {
    const { name } = gl.getActiveUniform(p, i)
    u[name] = gl.getUniformLocation(p, name)
  }
  return { p, u }
}

/** One interleaved float buffer. `sizes` are the attribute sizes, in order. */
function makeMesh(gl, data, sizes, index) {
  const vao = gl.createVertexArray()
  gl.bindVertexArray(vao)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW)
  const stride = sizes.reduce((a, b) => a + b, 0)
  let off = 0
  sizes.forEach((s, i) => {
    gl.enableVertexAttribArray(i)
    gl.vertexAttribPointer(i, s, gl.FLOAT, false, stride * 4, off * 4)
    off += s
  })
  if (index) {
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, index, gl.STATIC_DRAW)
  }
  gl.bindVertexArray(null)
  return { vao, count: index ? index.length : data.length / stride }
}

/**
 * Builds the scene on `canvas`. Returns null when WebGL2 is not available.
 * `heights` is the Uint16Array of elevations in centimetres; `map` is
 * kaimurMap.json; `marks` are extra [{ name, lat, lon }] to report positions for.
 */
export function createValley(canvas, heights, map, marks = []) {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'low-power' })
  if (!gl) return null

  const h = (i, j) => heights[Math.min(N - 1, Math.max(0, j)) * N + Math.min(N - 1, Math.max(0, i))] / 100
  const lift = LIFT / UNIT_M
  const heightAt = (u, v) => {
    const x = Math.min(Math.max(u, 0), 1) * (N - 1)
    const y = Math.min(Math.max(v, 0), 1) * (N - 1)
    const i = Math.floor(x)
    const j = Math.floor(y)
    const a = x - i
    const b = y - j
    return (h(i, j) * (1 - a) + h(i + 1, j) * a) * (1 - b) + (h(i, j + 1) * (1 - a) + h(i + 1, j + 1) * a) * b
  }
  const world = (u, v, up = 0) => [u * 2 - 1, (heightAt(u, v) - LOW) * lift + up, v * 2 - 1]

  /* Ground */
  const ground = new Float32Array(N * N * 6)
  const cell = 2 / (N - 1)
  for (let j = 0, k = 0; j < N; j++) for (let i = 0; i < N; i++) {
    ground[k++] = i / (N - 1)
    ground[k++] = j / (N - 1)
    ground[k++] = h(i, j)
    ground[k++] = 0
    ground[k++] = (-(h(i + 1, j) - h(i - 1, j)) * lift) / (2 * cell)
    ground[k++] = (-(h(i, j + 1) - h(i, j - 1)) * lift) / (2 * cell)
  }
  const index = new Uint32Array((N - 1) * (N - 1) * 6)
  for (let j = 0, k = 0; j < N - 1; j++) for (let i = 0; i < N - 1; i++) {
    const a = j * N + i
    index.set([a, a + N, a + 1, a + 1, a + N, a + N + 1], k)
    k += 6
  }
  const meshGround = makeMesh(gl, ground, [4, 2], index)

  /* Water and roads: flat ribbons laid just above the ground. */
  const ribbons = (lines) => {
    const out = []
    lines.forEach((flat) => {
      let run = 0
      for (let i = 0; i + 3 < flat.length; i += 2) {
        const a = [flat[i] / 4096, flat[i + 1] / 4096]
        const b = [flat[i + 2] / 4096, flat[i + 3] / 4096]
        const len = Math.hypot(b[0] - a[0], b[1] - a[1])
        const steps = Math.max(1, Math.ceil(len * 140))
        const sx = -(b[1] - a[1]) / (len || 1)
        const sz = (b[0] - a[0]) / (len || 1)
        for (let s = 0; s < steps; s++) {
          const t0 = s / steps
          const t1 = (s + 1) / steps
          const u0 = a[0] + (b[0] - a[0]) * t0
          const v0 = a[1] + (b[1] - a[1]) * t0
          const u1 = a[0] + (b[0] - a[0]) * t1
          const v1 = a[1] + (b[1] - a[1]) * t1
          const p = world(u0, v0, 0.0016)
          const q = world(u1, v1, 0.0016)
          const r0 = run + len * t0
          const r1 = run + len * t1
          // Draws outward from the north-west corner as `uShow` rises.
          const d0 = (u0 + v0) / 2
          const d1 = (u1 + v1) / 2
          const A = [...p, d0, sx, sz, r0]
          const B = [...p, d0, -sx, -sz, r0]
          const C = [...q, d1, sx, sz, r1]
          const D = [...q, d1, -sx, -sz, r1]
          out.push(...A, ...B, ...C, ...C, ...B, ...D)
        }
        run += len
      }
    })
    return makeMesh(gl, new Float32Array(out), [4, 3])
  }
  const meshWater = ribbons(map.water)
  const meshRoads = ribbons(map.roads)

  /* Places and the arcs that join them. */
  const places = map.places.map(([name, u, v, kind]) => ({ name, kind, p: world(u, v, 0.004) }))
  const meshDots = makeMesh(gl, new Float32Array(places.flatMap((x) => [...x.p, x.kind ? 0.03 : 0.017])), [4])
  const farms = marks.map(({ name, lat, lon }) => ({
    name,
    p: world(
      (lon - EAST[0]) / (EAST[1] - EAST[0]),
      (mercator(NORTH[1]) - mercator(lat)) / (mercator(NORTH[1]) - mercator(NORTH[0])),
    ),
  }))
  const hub = places.find((x) => x.name === 'Bhabua') || places[0]
  const arcs = []
  places.filter((x) => x !== hub).forEach((x, n) => {
    const span = Math.hypot(x.p[0] - hub.p[0], x.p[2] - hub.p[2])
    const at = (t) => [
      hub.p[0] + (x.p[0] - hub.p[0]) * t,
      hub.p[1] + (x.p[1] - hub.p[1]) * t + Math.sin(Math.PI * t) * (0.05 + span * 0.26),
      hub.p[2] + (x.p[2] - hub.p[2]) * t,
    ]
    for (let s = 0; s < 36; s++) {
      arcs.push(...at(s / 36), s / 36, n * 0.17, 0, 0, ...at((s + 1) / 36), (s + 1) / 36, n * 0.17, 0, 0)
    }
  })
  const meshArcs = makeMesh(gl, new Float32Array(arcs), [4, 3])

  /* Rain: 900 streaks; a month draws its share of them. */
  const RAIN = 900
  const rain = new Float32Array(RAIN * 8)
  for (let i = 0; i < RAIN; i++) {
    // A fixed low-discrepancy scatter, so the picture is the same every visit.
    const x = ((i * 0.754877666) % 1) * 2 - 1
    const z = ((i * 0.569840291) % 1) * 2 - 1
    const ph = (i * 0.618033989) % 1
    rain.set([x, z, ph, 0, x, z, ph, 1], i * 8)
  }
  const meshRain = makeMesh(gl, rain, [4])

  const prog = {
    ground: makeProgram(gl, GROUND_VS, GROUND_FS),
    ribbon: makeProgram(gl, RIBBON_VS, RIBBON_FS),
    arc: makeProgram(gl, ARC_VS, ARC_FS),
    dot: makeProgram(gl, DOT_VS, DOT_FS),
    rain: makeProgram(gl, RAIN_VS, RAIN_FS),
  }

  /* Satellite pictures. Until one arrives it is the ground's own dark green. */
  const blank = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, blank)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([18, 38, 28]))
  const textures = {}
  const aniso = gl.getExtension('EXT_texture_filter_anisotropic')

  return {
    setPicture(key, img) {
      const t = gl.createTexture()
      gl.bindTexture(gl.TEXTURE_2D, t)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img)
      gl.generateMipmap(gl.TEXTURE_2D)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8)
      textures[key] = t
    },
    resize(w, ht, dpr) {
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(ht * dpr)
    },
    /** Draws one frame and returns the screen position (0..1) of each place and mark. */
    draw(s) {
      const w = canvas.width
      const ht = canvas.height
      const vp = mul(perspective(s.fov, w / ht, 0.02, 8), lookAt(s.eye, s.at))
      // Slides the picture sideways, so the subject can sit beside the text.
      for (let c = 0; c < 4; c++) {
        vp[c * 4] += (s.shiftX || 0) * vp[c * 4 + 3]
        vp[c * 4 + 1] += (s.shiftY || 0) * vp[c * 4 + 3]
      }
      gl.viewport(0, 0, w, ht)
      gl.clearColor(0.02, 0.043, 0.033, 1)
      gl.depthMask(true) // or the depth buffer would not clear
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
      gl.enable(gl.DEPTH_TEST)
      gl.disable(gl.BLEND)

      const bind = (p) => {
        gl.useProgram(p.p)
        gl.uniformMatrix4fv(p.u.uVP, false, vp)
        if (p.u.uTime) gl.uniform1f(p.u.uTime, s.time)
        if (p.u.uEye) gl.uniform3fv(p.u.uEye, s.eye)
        return p.u
      }
      let u = bind(prog.ground)
      gl.uniform1f(u.uLift, lift)
      gl.activeTexture(gl.TEXTURE0)
      gl.bindTexture(gl.TEXTURE_2D, textures[s.from] || textures[s.to] || blank)
      gl.activeTexture(gl.TEXTURE1)
      gl.bindTexture(gl.TEXTURE_2D, textures[s.to] || textures[s.from] || blank)
      gl.uniform1i(u.uA, 0)
      gl.uniform1i(u.uB, 1)
      gl.uniform1f(u.uBlend, s.blend)
      gl.uniform1f(u.uSat, s.sat)
      gl.uniform1f(u.uLines, s.lines)
      gl.uniform1f(u.uDay, s.day)
      gl.uniform1f(u.uScan, s.scan)
      gl.bindVertexArray(meshGround.vao)
      gl.drawElements(gl.TRIANGLES, meshGround.count, gl.UNSIGNED_INT, 0)

      // Everything luminous is added on top and never hides the ground.
      gl.enable(gl.BLEND)
      gl.blendFunc(gl.ONE, gl.ONE)
      gl.depthMask(false)
      if (s.build > 0.005) {
        u = bind(prog.ribbon)
        gl.uniform1f(u.uShow, s.build)
        gl.uniform1f(u.uWidth, 0.0013)
        gl.uniform1f(u.uPulse, 0.25)
        gl.uniform3f(u.uColor, 0.95 * s.glow, 0.62 * s.glow, 0.3 * s.glow)
        gl.bindVertexArray(meshRoads.vao)
        gl.drawArrays(gl.TRIANGLES, 0, meshRoads.count)
        gl.uniform1f(u.uWidth, 0.0019)
        gl.uniform1f(u.uPulse, 1)
        gl.uniform3f(u.uColor, 0.25 * s.glow, 0.72 * s.glow, 0.95 * s.glow)
        gl.bindVertexArray(meshWater.vao)
        gl.drawArrays(gl.TRIANGLES, 0, meshWater.count)
      }
      if (s.net > 0.005) {
        u = bind(prog.arc)
        gl.uniform1f(u.uShow, s.net)
        gl.uniform3f(u.uColor, 0.7, 1, 0.5)
        gl.bindVertexArray(meshArcs.vao)
        gl.drawArrays(gl.LINES, 0, meshArcs.count)
      }
      if (s.dots > 0.005) {
        u = bind(prog.dot)
        gl.uniform1f(u.uShow, s.dots)
        gl.uniform1f(u.uPx, ht * 1.5)
        gl.uniform3f(u.uColor, 1, 0.86, 0.5)
        gl.bindVertexArray(meshDots.vao)
        gl.drawArrays(gl.POINTS, 0, meshDots.count)
      }
      if (s.rain > 0.005) {
        u = bind(prog.rain)
        gl.uniform1f(u.uShow, 1)
        gl.bindVertexArray(meshRain.vao)
        gl.drawArrays(gl.LINES, 0, Math.round(RAIN * Math.min(s.rain, 1)) * 2)
      }
      gl.bindVertexArray(null)

      return [...places, ...farms].map(({ name, p }) => {
        const q = [0, 1, 3].map((r) => vp[r] * p[0] + vp[4 + r] * p[1] + vp[8 + r] * p[2] + vp[12 + r])
        return { name, x: (q[0] / q[2]) * 0.5 + 0.5, y: 0.5 - (q[1] / q[2]) * 0.5, front: q[2] > 0 }
      })
    },
    destroy() {
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    },
  }
}
