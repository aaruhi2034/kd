import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api, getToken, setToken, assetUrl } from '../api'
import { useSite } from '../SiteContext'
import { CATS, GCATS } from '../data'
import { GalleryThumb } from '../components/Bits'

const fmt = (iso) => new Date(iso).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })
const STATUSES = ['New', 'Contacted', 'Admitted', 'Closed']

function Login({ onLogin }) {
  const [f, setF] = useState({ email: '', password: '' })
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const submit = async (e) => {
    e.preventDefault(); setErr(''); setBusy(true)
    try { const r = await api('/auth/login', { method: 'POST', body: f }); setToken(r.token); onLogin(r.email) }
    catch (x) { setErr(x.message) } finally { setBusy(false) }
  }
  return (
    <form className="card login" onSubmit={submit}>
      <h2>Admin Login</h2>
      {err && <div className="msg bad">{err}</div>}
      <label htmlFor="em">Email</label><input id="em" type="email" autoComplete="username" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} required />
      <label htmlFor="pw">Password</label><input id="pw" type="password" autoComplete="current-password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} required />
      <p style={{ marginTop: 14 }}><button className="btn" disabled={busy}>{busy ? 'Signing in...' : 'Login'}</button></p>
    </form>
  )
}

function useLoad(path) {
  const [data, setData] = useState(null)
  const [err, setErr] = useState('')
  const reload = useCallback(() => api(path, { auth: true }).then((d) => { setData(d); setErr('') }).catch((e) => setErr(e.message)), [path])
  useEffect(() => { reload() }, [reload])
  return [data, err, reload]
}

function Overview({ go }) {
  const [stats] = useLoad('/enquiries/stats')
  const [list] = useLoad('/enquiries?limit=5')
  const { courses } = useSite()
  const cards = [['Total Enquiries', stats?.total], ['New Enquiries', stats?.new], ['Today', stats?.today], ['Courses', courses.length]]
  return (
    <>
      <div className="grid" style={{ marginBottom: 16 }}>{cards.map(([l, n]) => <div className="card" key={l}><h3>{n ?? '...'}</h3><p>{l}</p></div>)}</div>
      <h2>Recent Enquiries <button className="btn alt" style={{ padding: '4px 10px', fontSize: 13 }} onClick={() => go('enquiries')}>View all</button></h2>
      <div style={{ overflowX: 'auto', marginTop: 8 }}>
        <table><thead><tr><th>Date</th><th>Name</th><th>Mobile</th><th>Course</th><th>Source</th></tr></thead>
          <tbody>{(list || []).map((e) => <tr key={e._id}><td>{fmt(e.createdAt)}</td><td>{e.name}</td><td>{e.mobile}</td><td>{e.course}</td><td>{e.source}</td></tr>)}</tbody></table>
      </div>
      {list && list.length === 0 && <p className="lead" style={{ marginTop: 10 }}>No enquiries yet.</p>}
    </>
  )
}

function Enquiries() {
  const [list, err, reload] = useLoad('/enquiries')
  const [msg, setMsg] = useState('')
  const setStatus = async (id, status) => { try { await api(`/enquiries/${id}`, { method: 'PATCH', body: { status }, auth: true }); reload() } catch (e) { setMsg(e.message) } }
  const remove = async (id) => { if (!confirm('Delete this enquiry?')) return; try { await api(`/enquiries/${id}`, { method: 'DELETE', auth: true }); reload() } catch (e) { setMsg(e.message) } }
  const csv = () => {
    const keys = ['_id', 'createdAt', 'status', 'source', 'name', 'father', 'mobile', 'email', 'dob', 'gender', 'qualification', 'course', 'address', 'message']
    const q = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`
    const text = [keys.join(','), ...list.map((e) => keys.map((k) => q(e[k])).join(','))].join('\n')
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'text/csv' })); a.download = 'enquiries.csv'; a.click()
  }
  return (
    <>
      <h2>Admission Enquiries ({list?.length ?? '...'})</h2>
      {(err || msg) && <div className="msg bad">{err || msg}</div>}
      {list && list.length > 0 && <p style={{ margin: '8px 0' }}><button className="btn alt" onClick={csv}>Download CSV</button></p>}
      <div style={{ overflowX: 'auto' }}>
        <table><thead><tr><th>Date</th><th>Name</th><th>Mobile</th><th>Course</th><th>Source</th><th>Details</th><th>Status</th><th></th></tr></thead>
          <tbody>{(list || []).map((e) => (
            <tr key={e._id}>
              <td>{fmt(e.createdAt)}</td><td>{e.name}</td><td>{e.mobile}</td><td>{e.course}</td><td>{e.source}</td>
              <td>{[e.father && `Father: ${e.father}`, e.email && `Email: ${e.email}`, e.dob && `DOB: ${e.dob.slice(0, 10)}`, e.gender && `Gender: ${e.gender}`, e.qualification && `Qual: ${e.qualification}`, e.address && `Address: ${e.address}`, e.message && `Msg: ${e.message}`].filter(Boolean).map((t, i) => <div key={i}>{t}</div>)}</td>
              <td><select aria-label="Status" value={e.status} onChange={(ev) => setStatus(e._id, ev.target.value)}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select></td>
              <td><button onClick={() => remove(e._id)}>Delete</button></td>
            </tr>))}</tbody></table>
      </div>
      {list && list.length === 0 && <p className="lead" style={{ marginTop: 10 }}>No enquiries yet.</p>}
    </>
  )
}

function Courses() {
  const { courses, refresh } = useSite()
  const blank = { name: '', category: CATS[1], description: '' }
  const [f, setF] = useState(blank)
  const [edit, setEdit] = useState(null)
  const [msg, setMsg] = useState({ t: '', bad: false })
  const run = async (fn, ok) => { try { await fn(); await refresh(); setMsg({ t: ok, bad: false }) } catch (e) { setMsg({ t: e.message, bad: true }) } }
  const add = (e) => { e.preventDefault(); run(async () => { await api('/courses', { method: 'POST', body: f, auth: true }); setF(blank) }, 'Course added') }
  return (
    <>
      {msg.t && <div className={`msg ${msg.bad ? 'bad' : ''}`}>{msg.t}</div>}
      <h2>Add Course</h2>
      <form onSubmit={add} className="card" style={{ margin: '10px 0 20px' }}>
        <div className="row2">
          <div><label htmlFor="cn">Course name</label><input id="cn" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></div>
          <div><label htmlFor="cc">Category</label><select id="cc" value={f.category} onChange={(e) => setF({ ...f, category: e.target.value })}>{CATS.slice(1).map((c) => <option key={c}>{c}</option>)}</select></div>
        </div>
        <label htmlFor="cd">Description</label><textarea id="cd" rows="2" value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} />
        <p style={{ marginTop: 10 }}><button className="btn">Add Course</button></p>
      </form>
      <h2>All Courses ({courses.length})</h2>
      <div style={{ overflowX: 'auto', marginTop: 8 }}>
        <table><thead><tr><th>Name</th><th>Category</th><th>Description</th><th></th></tr></thead>
          <tbody>{courses.map((c) => edit?._id === c._id ? (
            <tr key={c._id}>
              <td><input value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} /></td>
              <td><select value={edit.category} onChange={(e) => setEdit({ ...edit, category: e.target.value })}>{CATS.slice(1).map((x) => <option key={x}>{x}</option>)}</select></td>
              <td><textarea rows="2" value={edit.description} onChange={(e) => setEdit({ ...edit, description: e.target.value })} /></td>
              <td><button onClick={() => run(async () => { await api(`/courses/${c._id}`, { method: 'PUT', body: edit, auth: true }); setEdit(null) }, 'Course updated')}>Save</button> <button onClick={() => setEdit(null)}>Cancel</button></td>
            </tr>
          ) : (
            <tr key={c._id}><td>{c.name}</td><td>{c.category}</td><td>{c.description}</td>
              <td><button onClick={() => setEdit({ ...c })}>Edit</button> <button onClick={() => confirm(`Delete ${c.name}?`) && run(() => api(`/courses/${c._id}`, { method: 'DELETE', auth: true }), 'Course deleted')}>Delete</button></td></tr>
          ))}</tbody></table>
      </div>
    </>
  )
}

function GalleryMgr() {
  const [items, err, reload] = useLoad('/gallery')
  const [f, setF] = useState({ title: '', category: GCATS[1], imageUrl: '' })
  const [file, setFile] = useState(null)
  const [msg, setMsg] = useState({ t: '', bad: false })
  const add = async (e) => {
    e.preventDefault()
    const form = new FormData()
    form.append('title', f.title); form.append('category', f.category)
    if (file) form.append('image', file); else if (f.imageUrl) form.append('imageUrl', f.imageUrl)
    try { await api('/gallery', { method: 'POST', form, auth: true }); setF({ title: '', category: GCATS[1], imageUrl: '' }); setFile(null); e.target.reset(); reload(); setMsg({ t: 'Image added', bad: false }) }
    catch (x) { setMsg({ t: x.message, bad: true }) }
  }
  const del = async (id) => { if (!confirm('Delete this image?')) return; try { await api(`/gallery/${id}`, { method: 'DELETE', auth: true }); reload() } catch (x) { setMsg({ t: x.message, bad: true }) } }
  return (
    <>
      {(msg.t || err) && <div className={`msg ${msg.bad || err ? 'bad' : ''}`}>{err || msg.t}</div>}
      <h2>Add Gallery Image</h2>
      <form onSubmit={add} className="card" style={{ margin: '10px 0 20px' }}>
        <div className="row2">
          <div><label htmlFor="gt">Title</label><input id="gt" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} required /></div>
          <div><label htmlFor="gc">Category</label><select id="gc" value={f.category} onChange={(e) => setF({ ...f, category: e.target.value })}>{GCATS.slice(1).map((c) => <option key={c}>{c}</option>)}</select></div>
          <div><label htmlFor="gf">Upload photo (JPG/PNG/WEBP, max 3 MB)</label><input id="gf" type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setFile(e.target.files[0] || null)} /></div>
          <div><label htmlFor="gu">...or image URL</label><input id="gu" value={f.imageUrl} onChange={(e) => setF({ ...f, imageUrl: e.target.value })} placeholder="https://..." /></div>
        </div>
        <p style={{ marginTop: 10 }}><button className="btn">Add Image</button></p>
      </form>
      <h2>Gallery ({items?.length ?? '...'})</h2>
      <div className="gal" style={{ marginTop: 10 }}>
        {(items || []).map((g) => (
          <div key={g._id}><GalleryThumb item={g} /><p style={{ fontSize: 13 }}>{g.title} - {g.category}</p><button onClick={() => del(g._id)}>Delete</button></div>
        ))}
      </div>
    </>
  )
}

function InfoForm() {
  const { info, refresh } = useSite()
  const [f, setF] = useState(info)
  const [msg, setMsg] = useState({ t: '', bad: false })
  const setC = (i, k, v) => setF({ ...f, contacts: f.contacts.map((c, j) => (j === i ? { ...c, [k]: v } : c)) })
  const save = async (e) => {
    e.preventDefault()
    try { await api('/institute', { method: 'PUT', body: f, auth: true }); await refresh(); setMsg({ t: 'Saved', bad: false }) }
    catch (x) { setMsg({ t: x.message + (x.errors ? ': ' + Object.values(x.errors).join(', ') : ''), bad: true }) }
  }
  return (
    <form onSubmit={save} className="card">
      <h2>Institute Information</h2>
      {msg.t && <div className={`msg ${msg.bad ? 'bad' : ''}`}>{msg.t}</div>}
      <div className="row2">
        <div><label htmlFor="in">Institute name</label><input id="in" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></div>
        <div><label htmlFor="it">Tagline</label><input id="it" value={f.tagline || ''} onChange={(e) => setF({ ...f, tagline: e.target.value })} /></div>
        {f.contacts.map((c, i) => (
          <div key={i} className="row2" style={{ gridColumn: '1 / -1' }}>
            <div><label>{c.role} name</label><input value={c.name} onChange={(e) => setC(i, 'name', e.target.value)} /></div>
            <div><label>{c.role} mobile</label><input inputMode="numeric" maxLength={10} value={c.phone} onChange={(e) => setC(i, 'phone', e.target.value)} /></div>
          </div>
        ))}
      </div>
      <label htmlFor="ia">Address</label><textarea id="ia" rows="2" value={f.address} onChange={(e) => setF({ ...f, address: e.target.value })} />
      <p style={{ marginTop: 10 }}><button className="btn">Save Information</button></p>
      <p style={{ fontSize: 13, color: '#666' }}>The first contact's number is also used for the WhatsApp button (+91).</p>
    </form>
  )
}

const TABS = [['overview', 'Dashboard Overview'], ['enquiries', 'Admission Enquiries'], ['courses', 'Course Management'], ['gallery', 'Gallery Management'], ['info', 'Institute Information']]

export default function AdminApp() {
  const [email, setEmail] = useState(null)
  const [checking, setChecking] = useState(!!getToken())
  const [tab, setTab] = useState('overview')
  useEffect(() => {
    if (!getToken()) return
    api('/auth/me', { auth: true }).then((r) => setEmail(r.email)).catch(() => {}).finally(() => setChecking(false))
  }, [])
  const logout = () => { setToken(null); setEmail(null) }
  return (
    <div>
      <header className="adminhead"><div className="bar"><span className="logo"><b>K.D. Computer Institute - Admin</b></span>
        <span style={{ color: '#fff' }}>{email && <>{email} <button className="btn alt" style={{ padding: '4px 10px' }} onClick={logout}>Logout</button> </>}<Link to="/" style={{ color: '#ffc61a' }}>Back to website</Link></span></div></header>
      <section><div className="wrap">
        {checking ? <p>Checking login...</p> : !email ? <Login onLogin={setEmail} /> : (
          <>
            <div className="tabs">{TABS.map(([k, l]) => <button key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l}</button>)}</div>
            {tab === 'overview' && <Overview go={setTab} />}
            {tab === 'enquiries' && <Enquiries />}
            {tab === 'courses' && <Courses />}
            {tab === 'gallery' && <GalleryMgr />}
            {tab === 'info' && <InfoForm />}
          </>
        )}
      </div></section>
    </div>
  )
}
