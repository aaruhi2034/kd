import { useMemo, useState } from 'react'
import { PageHead } from '../components/Layout'
import { CourseCard } from '../components/Bits'
import { useSite } from '../SiteContext'
import { CATS } from '../data'

export default function Courses() {
  const { courses, loading } = useSite()
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')
  const list = useMemo(() => courses.filter((c) => (cat === 'All' || c.category === cat) && `${c.name} ${c.description} ${c.category}`.toLowerCase().includes(q.trim().toLowerCase())), [courses, q, cat])
  return (
    <>
      <section><div className="wrap">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search courses (e.g. Python, Tally, AI)" aria-label="Search courses" />
        <div className="filters" style={{ marginTop: 12 }}>
          {CATS.map((c) => <button key={c} className={c === cat ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>)}
        </div>
        <p className="lead">{loading ? 'Loading courses...' : `${list.length} course${list.length === 1 ? '' : 's'} found`}</p>
        <div className="grid">{list.map((c) => <CourseCard key={c._id} c={c} />)}</div>
      </div></section>
    </>
  )
}
