import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useSite } from '../SiteContext'
import { waLink, assetUrl } from '../api'
import { WHY, FAQ, photoFor } from '../data'

export function CourseCard({ c }) {
  const { info } = useSite()
  return (
    <div className="card">
      <div className="cat">{c.category}</div>
      <h3>{c.name}</h3>
      <p>{c.description}</p>
      <Link className="btn" to={`/courses/${c.slug}`}>View Details</Link>
      <a className="btn alt" target="_blank" rel="noreferrer" href={waLink(info.whatsapp, `Hello, I want to enquire about the ${c.name} course at K.D. Computer Institute.`)}>Enquire Now</a>
    </div>
  )
}

export const WhyGrid = () => (
  <div className="grid">{WHY.map(([, t, d]) => <div className="card" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
)

export const Faq = () => (
  <div>{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p style={{ marginTop: 6 }}>{a}</p></details>)}</div>
)

export function GalleryThumb({ item, ...rest }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <div className="ph txt" {...rest}>{item.title}</div>
    : <div className="ph" {...rest}><img src={assetUrl(photoFor(item))} alt={item.title} loading="lazy" onError={() => setFailed(true)} /></div>
}

export function Lightbox({ items, index, setIndex }) {
  if (index === null || !items[index]) return null
  const g = items[index]
  const step = (d) => setIndex((index + d + items.length) % items.length)
  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label={g.title} onClick={() => setIndex(null)}
      onKeyDown={(e) => { if (e.key === 'Escape') setIndex(null); if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1) }} tabIndex={-1} ref={(el) => el && el.focus()}>
      <div className="big" onClick={(e) => e.stopPropagation()}><img src={assetUrl(photoFor(g))} alt={g.title} /></div>
      <p style={{ margin: 10 }}>{g.category} {index + 1}/{items.length}</p>
      <p onClick={(e) => e.stopPropagation()}>
        <button className="btn alt" onClick={() => step(-1)}>Prev</button>{' '}
        <button className="btn alt" onClick={() => setIndex(null)}>Close</button>{' '}
        <button className="btn alt" onClick={() => step(1)}>Next</button>
      </p>
    </div>
  )
}
