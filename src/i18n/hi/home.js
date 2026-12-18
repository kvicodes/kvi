// Stand-in for text/home.js. Its Hindi arrives with the Hindi chunk (see
// load.js); until then these are empty and pages show English.
// Generated with the other stand-ins; add an export here when text/home.js gains one.
export let home = {}
export let films = {}
export let projectTitles = {}
export let valleyCopy = {}
export let monthNames = {}
export let pictures = {}

export function fill(m) {
  home = m.home
  films = m.films
  projectTitles = m.projectTitles
  valleyCopy = m.valleyCopy
  monthNames = m.monthNames
  pictures = m.pictures
}
