import { PageHead } from '../components/Layout'
import { GalleryThumb } from '../components/Bits'

export default function About() {
  return (
    <>
      <section><div className="wrap">
        <h2>Empowering Students Through Computer Education</h2>
        <p className="lead">Learn Today. Practice Today. Lead Tomorrow.</p>
        <div className="cols">
          <div>
            <p>K.D. Computer Institute makes computer education simple, practical and useful. Our courses cover diplomas, computer fundamentals, programming, accounting and business tools, and modern technology such as AI, ChatGPT and Power BI.</p>
            <p style={{ marginTop: 10 }}>In a peaceful and comfortable environment, students move from theory to practical lab work, supported by course materials and organized weekly tests. Students who need extra help get special attention.</p>
            <ul className="tick" style={{ marginTop: 12 }}><li>Computer education</li><li>Practical training</li><li>Digital skills</li><li>Programming knowledge</li><li>Student development</li></ul>
          </div>
          <div className="gal"><GalleryThumb item={{ title: 'Computer Lab 1', category: 'Computer Lab' }} /><GalleryThumb item={{ title: 'Classroom 1', category: 'Classroom' }} /></div>
        </div>
      </div></section>
    </>
  )
}
