import { useParams } from 'react-router-dom'
import NotFound from './NotFound.jsx'
import Img from '../components/Img.jsx'
import { PageHero } from '../components/shared.jsx'
import { TextLink } from '../components/ui.jsx'
import { diaries, diaryPath, farmNames, hasDiary } from '../data/diary/index.js'
import { formatDate, proofCopy } from '../data/proof.js'
import useDocumentMeta from '../lib/useDocumentMeta.js'

const c = proofCopy.diary

function Diary({ farm }) {
  const name = farmNames[farm]
  useDocumentMeta({ title: c.title(name), description: c.lead(name), path: diaryPath(farm) })
  return (
    <>
      <PageHero title={c.title(name)} lede={c.lead(name)} />
      <section className="band">
        <ol className="shell max-w-prose">
          {diaries[farm].map((e) => (
            <li key={e.date + e.note} className="border-t border-line py-8">
              <h2 className="eyebrow"><time dateTime={e.date}>{formatDate(e.date)}</time></h2>
              <p className="mt-3">{e.note}</p>
              {e.photos?.map((ph) => (
                <Img key={ph.src} src={ph.src} alt={ph.alt} loading="lazy" decoding="async" className="mt-5 w-full rounded-img" />
              ))}
            </li>
          ))}
        </ol>
        <p className="shell mt-6"><TextLink to={`/greens#kaimur-farms-${farm}`} arrow>{c.back}</TextLink></p>
      </section>
    </>
  )
}

/** /farms/<farm>/diary: shown only when that farm has a published entry. */
export default function FarmDiary() {
  const { farm } = useParams()
  return hasDiary(farm) ? <Diary key={farm} farm={farm} /> : <NotFound />
}
