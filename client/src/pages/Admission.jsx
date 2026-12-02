import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PageHead } from '../components/Layout'
import { useSite } from '../SiteContext'
import { api, waLink, validMobile, validEmail } from '../api'

const empty = { name: '', father: '', mobile: '', email: '', dob: '', gender: '', address: '', qualification: '', course: '', message: '' }

export function validate(f) {
  const e = {}
  if (!f.name.trim()) e.name = 'Student name is required'
  if (!f.father.trim()) e.father = "Father's name is required"
  if (!f.mobile.trim()) e.mobile = 'Mobile number is required'
  else if (!validMobile(f.mobile)) e.mobile = 'Enter a valid 10-digit mobile number'
  if (f.email.trim() && !validEmail(f.email)) e.email = 'Enter a valid email'
  if (!f.dob) e.dob = 'Date of birth is required'
  else if (new Date(f.dob) > new Date()) e.dob = 'Date cannot be in the future'
  if (!f.gender) e.gender = 'Select gender'
  if (!f.address.trim()) e.address = 'Full address is required'
  if (!f.qualification) e.qualification = 'Select qualification'
  if (!f.course) e.course = 'Select a course'
  return e
}

export default function Admission() {
  const { courses, info } = useSite()
  const [params] = useSearchParams()
  const [f, setF] = useState(empty)
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const [serverErr, setServerErr] = useState('')
  const [done, setDone] = useState(null)

  useEffect(() => {
    const course = params.get('course'), offer = params.get('offer')
    setF((p) => ({ ...p, course: course || p.course, message: offer && !p.message ? `I am interested in: ${offer}` : p.message }))
  }, [params])

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const err = (k) => errors[k] && <div className="err" role="alert">{errors[k]}</div>

  const submit = async (ev) => {
    ev.preventDefault()
    setServerErr('')
    const er = validate(f); setErrors(er)
    if (Object.keys(er).length) return
    const course = courses.find((c) => c.slug === f.course)?.name || f.course
    setBusy(true)
    try {
      const res = await api('/enquiries', { method: 'POST', body: { ...f, course, source: 'Admission Form' } })
      setDone({ ...f, course, ref: res.ref }); setF(empty); window.scrollTo(0, 0)
    } catch (e) {
      if (e.errors) setErrors(e.errors)
      setServerErr(e.message)
    } finally { setBusy(false) }
  }

  const waText = (x) => `Hello K.D. Computer Institute,\nAdmission enquiry\nStudent: ${x.name}\nFather: ${x.father}\nMobile: ${x.mobile}\nEmail: ${x.email || '-'}\nDOB: ${x.dob}\nGender: ${x.gender}\nQualification: ${x.qualification}\nCourse: ${x.course}\nAddress: ${x.address}\nMessage: ${x.message || '-'}`

  return (
    <>
      <section><div className="wrap" style={{ maxWidth: 800 }}>
        {done && (
          <div className="ok">
            <strong>Thank you, {done.name}!</strong> Your enquiry for {done.course} is saved (Ref {done.ref}).<br /><br />
            <a className="btn green" target="_blank" rel="noreferrer" href={waLink(info.whatsapp, waText(done))}>Send on WhatsApp</a>
          </div>
        )}
        {serverErr && <div className="msg bad">{serverErr}</div>}
        <form onSubmit={submit} noValidate>
          <div className="form2">
            <div><label htmlFor="name">Student Name *</label><input id="name" value={f.name} onChange={set('name')} autoComplete="name" />{err('name')}</div>
            <div><label htmlFor="father">Father's Name *</label><input id="father" value={f.father} onChange={set('father')} />{err('father')}</div>
            <div><label htmlFor="mobile">Mobile Number *</label><input id="mobile" value={f.mobile} onChange={set('mobile')} inputMode="numeric" maxLength={10} autoComplete="tel" />{err('mobile')}</div>
            <div><label htmlFor="email">Email</label><input id="email" type="email" value={f.email} onChange={set('email')} autoComplete="email" />{err('email')}</div>
            <div><label htmlFor="dob">Date of Birth *</label><input id="dob" type="date" max={new Date().toISOString().slice(0, 10)} value={f.dob} onChange={set('dob')} />{err('dob')}</div>
            <div><label htmlFor="gender">Gender *</label><select id="gender" value={f.gender} onChange={set('gender')}><option value="">Select</option><option>Male</option><option>Female</option><option>Other</option></select>{err('gender')}</div>
            <div className="full"><label htmlFor="address">Full Address *</label><textarea id="address" rows="2" value={f.address} onChange={set('address')} />{err('address')}</div>
            <div><label htmlFor="qualification">Qualification *</label>
              <select id="qualification" value={f.qualification} onChange={set('qualification')}><option value="">Select</option>{['Below 10th', '10th Pass', '12th Pass', 'Graduate', 'Post Graduate', 'Other'].map((q) => <option key={q}>{q}</option>)}</select>{err('qualification')}</div>
            <div><label htmlFor="course">Select Course *</label>
              <select id="course" value={f.course} onChange={set('course')}><option value="">Select course</option>{courses.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select>{err('course')}</div>
            <div className="full"><label htmlFor="message">Message</label><textarea id="message" rows="3" value={f.message} onChange={set('message')} /></div>
          </div>
          <p style={{ marginTop: 14 }}><button className="btn" type="submit" disabled={busy}>{busy ? 'Submitting...' : 'Submit Enquiry'}</button></p>
        </form>
      </div></section>
    </>
  )
}
