// Stand-in for text/media.js. Its Hindi arrives with the Hindi chunk (see
// load.js); until then these are empty and pages show English.
// Generated with the other stand-ins; add an export here when text/media.js gains one.
export let mediaAlt = {}

export function fill(m) {
  mediaAlt = m.mediaAlt
}
