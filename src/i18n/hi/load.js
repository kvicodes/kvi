// The Hindi text, loaded only when a Hindi page opens, so English visitors
// never download it. The stand-ins in this folder are filled in place.
import * as ui from './ui.js'
import * as home from './home.js'
import * as products from './products.js'
import * as rice from './rice.js'
import * as contact from './contact.js'
import * as media from './media.js'

let ready = false
let pending = null

export const hindiReady = () => ready

export function loadHindi() {
  pending ??= Promise.all([
    import('./text/ui.js').then(ui.fill),
    import('./text/home.js').then(home.fill),
    import('./text/products.js').then(products.fill),
    import('./text/rice.js').then(rice.fill),
    import('./text/contact.js').then(contact.fill),
    import('./text/media.js').then(media.fill),
  ]).then(() => {
    ready = true
  })
  return pending
}
