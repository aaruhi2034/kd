import { PageHead } from '../components/Layout'
import { WhyGrid, Faq } from '../components/Bits'

export default function Facilities() {
  return (
    <>
      <section><div className="wrap"><WhyGrid /></div></section>
      <section className="gray"><div className="wrap"><h2>Frequently Asked Questions</h2><div style={{ marginTop: 12 }}><Faq /></div></div></section>
    </>
  )
}
