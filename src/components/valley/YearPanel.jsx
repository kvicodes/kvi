import { Link } from 'react-router-dom'
import { months, pictures, valleyCopy } from '../../data/valley.js'

const c = valleyCopy.year
const MAX_RAIN = Math.max(...months.map((m) => m.rain))

/** Month slider: real rain and temperature averages, and the satellite picture behind it. */
export default function YearPanel({ month, onMonth }) {
  const m = months[month]
  const pic = pictures[m.picture]
  return (
    <div className="valley-panel">
      <h2 id="year-title" className="h2">{c.title}</h2>
      <p className="mt-3 max-w-[46ch]">{c.lead}</p>

      <p aria-hidden="true" className="year-month mt-6">{m.name}</p>
      <dl className="mt-3 grid grid-cols-2 gap-x-6">
        <div>
          <dt className="small text-muted">{c.rain}</dt>
          <dd className="year-value text-sky-ink">{m.rain.toFixed(1)}<span> mm</span></dd>
        </div>
        <div>
          <dt className="small text-muted">{c.temp}</dt>
          <dd className="year-value text-gold-light">{m.temp.toFixed(1)}<span> °C</span></dd>
        </div>
      </dl>

      <div className="year-scale mt-4">
        <div aria-hidden="true" className="year-bars">
          {months.map((x, i) => (
            <span key={x.name} data-on={i === month}>
              <i style={{ '--rain': x.rain / MAX_RAIN }} />
              <b>{x.name[0]}</b>
            </span>
          ))}
        </div>
        <input
          type="range"
          min="0"
          max="11"
          step="1"
          value={month}
          onChange={(e) => onMonth(Number(e.target.value))}
          aria-label={c.control}
          aria-valuetext={`${m.name}: ${m.rain.toFixed(1)} millimetres of rain a day, ${m.temp.toFixed(1)} degrees Celsius`}
          className="year-range"
        />
      </div>

      <p className="small mt-3 text-ink">
        {c.picture}, {pic.date}. <span className="text-muted">{pic.note}</span>
      </p>
      <p className="small mt-2 text-muted">
        {c.source} <Link to="/credits#open-data" className="tlink font-normal">{c.sources}</Link>
      </p>
    </div>
  )
}
