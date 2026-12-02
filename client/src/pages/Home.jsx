import { Link } from 'react-router-dom'
import { useSite } from '../SiteContext'
import { Faq } from '../components/Bits'
import { WHY, HOME_GROUPS } from '../data'
import hero from '../assets/hero.jpg'
import building from '../assets/building.jpg'

export default function Home() {
  const { info, courses } = useSite()
  const has = (slug) => courses.some((c) => c.slug === slug)
  const d = info.contacts[0], m = info.contacts[1]
  return (
    <>
      <div className="hero2"><div className="in">
        <div className="txt">
          <h1>Build Your Digital Future With <big>K.D. Computer Institute</big></h1>
          <div className="pill">A Complete Computer Training Institute</div>
          <div className="ticks"><div>Professional Courses</div><div>Expert Guidance</div><div>Practical Learning</div><div>Modern Technology</div></div>
          <p style={{ fontSize: 18, color: '#0a1f5c', fontWeight: 'bold', marginBottom: 14 }}>{info.tagline}</p>
          <Link className="btn round" to="/courses">Explore Courses &rarr;</Link>{' '}
          <Link className="btn alt round" to="/admission?offer=3 Days Free Trial Classes">Free Trial Classes</Link>
        </div>
        <img src={hero} alt="Students learning in the computer lab (demo photo, replace with institute photo)" />
      </div></div>

      <div className="wrap">
        <h2 className="sec-title">Our Courses</h2>
        <div className="ccards">
          {HOME_GROUPS.map(([cls, title, items]) => (
            <div key={cls} className={`cc ${cls}`}>
              <div className="h">{title}</div>
              <div className="b">{items.map(([slug, name], i) => (
                <span key={slug}>{i > 0 && ' | '}{has(slug) ? <Link to={`/courses/${slug}`}>{name}</Link> : name}</span>
              ))}</div>
              <div className="f"><Link to="/courses">View Details &rarr;</Link></div>
            </div>
          ))}
        </div>
      </div>

      <div className="offers"><div className="in">
        <div className="lab">Special<br />Offers</div>
        <div className="o"><b>3 Days</b>Free Trial Classes</div>
        <div className="o"><b>CCC Free</b>with 1 Year Courses</div>
        <div className="o"><b>50% OFF</b>on 1 Year Courses</div>
        <Link className="go" to="/admission">Apply Now &rarr;</Link>
      </div></div>

      <div className="trio">
        <div><span className="tag">Why Choose Us ?</span>
          <div className="why8">{WHY.map(([ic, t]) => <div key={t}><span>{ic}</span>{t}</div>)}</div>
        </div>
        <div><span className="tag">About K.D. Computer Institute</span>
          <div className="aboutbox"><div className="row">
            <div><h3>Empowering Students Through Computer Education</h3><p>A complete computer training institute focused on building practical computer knowledge and digital skills.</p><Link className="btn round" to="/about">Learn More &rarr;</Link></div>
            <img src={building} alt="Institute building (demo photo, replace with real photo)" />
          </div></div>
        </div>
        <div className="cbox"><h3>Contact Us</h3>
          {d && <p><strong>{d.role}</strong><br />{d.name}<br />{d.phone}</p>}
          {m && <p><strong>{m.role}</strong><br />{m.name}<br />{m.phone}</p>}
          <p>{info.address}</p>
          {d && <a className="y" href={`tel:${d.phone}`}>Call Now</a>}
          <a className="g" target="_blank" rel="noreferrer" href={`https://wa.me/${info.whatsapp}?text=Hello%20K.D.%20Computer%20Institute`}>WhatsApp</a>
        </div>
      </div>

      <section className="gray"><div className="wrap"><h2>Frequently Asked Questions</h2><div style={{ marginTop: 12 }}><Faq /></div></div></section>
    </>
  )
}
