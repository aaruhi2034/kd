import { Link, useParams } from 'react-router-dom'
import { PageHead } from '../components/Layout'
import { useSite } from '../SiteContext'
import { waLink } from '../api'

export default function CourseDetails() {
  const { slug } = useParams()
  const { courses, info, loading } = useSite()
  const c = courses.find((x) => x.slug === slug)
  if (loading) return <section><div className="wrap"><p>Loading...</p></div></section>
  if (!c) return <section><div className="wrap"><h2>Course not found</h2><p><Link to="/courses">Back to all courses</Link></p></div></section>
  return (
    <>
      <div className="pagehead"><div className="wrap"><p><Link to="/courses">&larr; All Courses</Link></p><h1>{c.name}</h1><p className="lead">{c.category}</p></div></div>
      <section><div className="wrap"><div className="cols">
        <div>
          <p>{c.description}</p>
          <h3 style={{ marginTop: 16 }}>What you will focus on</h3>
          <ul className="tick">{c.learn.map((l) => <li key={l}>{l}</li>)}</ul>
          <div className="demo" style={{ marginTop: 16 }}>Fees and duration: please contact the institute for current details.</div>
        </div>
        <div className="card">
          <h3>Interested in {c.name}?</h3>
          <p>Take a 3 Days Free Trial Class first.</p>
          <Link className="btn" to={`/admission?course=${c.slug}`}>Apply Now</Link>{' '}
          <a className="btn green" target="_blank" rel="noreferrer" href={waLink(info.whatsapp, `Hello, I want to enquire about the ${c.name} course at K.D. Computer Institute.`)}>WhatsApp Enquiry</a>{' '}
          <a className="btn alt" href={`tel:${info.contacts[0].phone}`}>Call {info.contacts[0].phone}</a>
        </div>
      </div></div></section>
    </>
  )
}
