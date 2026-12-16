import { valleyCopy } from '../data/valley.js'

/** A farm's pin on a satellite picture. The parent must be positioned. */
export default function FarmPin({ name, at }) {
  return (
    <span aria-hidden="true" className="valley-pin is-fixed" style={{ left: at[0], top: at[1] }}>
      <span><small>{valleyCopy.caption.farm}</small>{name}</span>
    </span>
  )
}
