// When the 3D valley may run, and when it should start.
//
// Phones with little memory or few cores, and anyone who asked to save data,
// get a still picture of the same view instead: the map costs seconds of
// processor time there and adds nothing they cannot see in the still.

/** True when this device should run the WebGL valley at all. */
export function canRun3D() {
  if (typeof navigator === 'undefined') return false
  if (navigator.connection?.saveData) return false
  if (navigator.deviceMemory && navigator.deviceMemory <= 2) return false
  if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) return false
  return true
}

const EVENTS = ['pointermove', 'pointerdown', 'touchstart', 'wheel', 'scroll', 'keydown']

/**
 * Calls `start` once the visitor first does something on the page (moves the
 * mouse, touches, scrolls or presses a key), or at once if the page is already
 * scrolled. Until then the still picture stands in, so loading the page costs
 * nothing extra. Returns a function that cancels the wait.
 */
export function whenEngaged(start) {
  let done = false
  const go = () => {
    if (done) return
    done = true
    stop()
    // Let the scroll or click that woke us run first.
    const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 200))
    idle(start, { timeout: 1500 })
  }
  const stop = () => EVENTS.forEach((e) => window.removeEventListener(e, go, { capture: true }))
  if (window.scrollY > 0) {
    go()
    return stop
  }
  EVENTS.forEach((e) => window.addEventListener(e, go, { capture: true, passive: true }))
  return () => {
    done = true
    stop()
  }
}
