import { useEffect, useState } from 'react'
import { PageHead } from '../components/Layout'
import { GalleryThumb, Lightbox } from '../components/Bits'
import { api } from '../api'
import { GCATS } from '../data'

export default function Gallery() {
  const [items, setItems] = useState([])
  const [err, setErr] = useState('')
  const [cat, setCat] = useState('All')
  const [idx, setIdx] = useState(null)
  useEffect(() => { api('/gallery').then(setItems).catch((e) => setErr(e.message)) }, [])
  const list = items.filter((g) => cat === 'All' || g.category === cat)
  return (
    <>
        <section><div className="wrap">
        <div className="filters">{GCATS.map((c) => <button key={c} className={c === cat ? 'on' : ''} onClick={() => { setCat(c); setIdx(null) }}>{c}</button>)}</div>
        {err && <div className="msg bad">{err}</div>}
        <div className="gal">{list.map((g, i) => <GalleryThumb key={g._id} item={g} onClick={() => setIdx(i)} style={{ cursor: 'pointer' }} />)}</div>
        {!err && list.length === 0 && <p>No images in this category yet.</p>}
      </div></section>
      <Lightbox items={list} index={idx} setIndex={setIdx} />
    </>
  )
}
