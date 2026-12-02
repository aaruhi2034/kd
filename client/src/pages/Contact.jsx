import { useState } from 'react'
import { useSite } from '../SiteContext'
import { api, validMobile } from '../api'

export default function Contact() {
  const { info } = useSite()
  const [f, setF] = useState({ name: '', mobile: '', message: '' })
  const [errors, setErrors] = useState({})
  const [msg, setMsg] = useState({ ok: '', bad: '' })
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const submit = async (ev) => {
    ev.preventDefault()
    setMsg({ ok: '', bad: '' })
    const er = {}
    if (!f.name.trim()) er.name = 'Name is required'
    if (!f.mobile.trim()) er.mobile = 'Mobile number is required'
    else if (!validMobile(f.mobile)) er.mobile = 'Enter a valid 10-digit mobile number'
    if (!f.message.trim()) er.message = 'Please write a message'
    setErrors(er)
    if (Object.keys(er).length) return
    setBusy(true)
    try {
      await api('/enquiries', { method: 'POST', body: { ...f, source: 'Contact Form', course: 'General Contact' } })
      setF({ name: '', mobile: '', message: '' }); setMsg({ ok: 'Message sent! We will contact you soon.', bad: '' })
    } catch (e) { if (e.errors) setErrors(e.errors); setMsg({ ok: '', bad: e.message }) } finally { setBusy(false) }
  }
  const E = (k) => errors[k] && <div className="err">{errors[k]}</div>
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(info.address)}&output=embed`
  return (
    <>
      <section><div className="wrap">
        <div className="cols">
          <div>
            {info.contacts.map((c) => (
              <div className="card" style={{ marginBottom: 12 }} key={c.phone}>
                <div className="cat">{c.role}</div><h3>{c.name}</h3><p>Mobile: {c.phone}</p>
                <a className="btn" href={`tel:${c.phone}`}>Call Now</a>{' '}
                <a className="btn green" target="_blank" rel="noreferrer" href={`https://wa.me/91${c.phone}?text=${encodeURIComponent('Hello ' + c.name)}`}>WhatsApp</a>
              </div>
            ))}
            <div className="card"><div className="cat">Address</div><p>{info.address}</p></div>
          </div>
          <form onSubmit={submit} noValidate className="card">
            <h3>Send us a message</h3>
            <label htmlFor="c_name">Your Name *</label><input id="c_name" value={f.name} onChange={set('name')} />{E('name')}
            <label htmlFor="c_mobile">Mobile Number *</label><input id="c_mobile" inputMode="numeric" maxLength={10} value={f.mobile} onChange={set('mobile')} />{E('mobile')}
            <label htmlFor="c_msg">Message *</label><textarea id="c_msg" rows="4" value={f.message} onChange={set('message')} />{E('message')}
            <p style={{ marginTop: 10 }}><button className="btn" type="submit" disabled={busy}>{busy ? 'Sending...' : 'Send Message'}</button></p>
            {msg.ok && <p style={{ color: '#1e8e3e', marginTop: 8 }}>{msg.ok}</p>}
            {msg.bad && <p style={{ color: '#c00', marginTop: 8 }}>{msg.bad}</p>}
          </form>
        </div>
        <h2 style={{ marginTop: 30 }}>Find Us</h2>
        <iframe title="K.D. Computer Institute on Google Maps" loading="lazy" src={mapSrc} />
        <p style={{ marginTop: 8 }}><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(info.address)}`} target="_blank" rel="noreferrer">Open in Google Maps</a></p>
      </div></section>
    </>
  )
}
