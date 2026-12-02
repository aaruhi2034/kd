import { Link } from 'react-router-dom'
export default function NotFound() {
  return <section><div className="wrap"><h2>404 - Page not found</h2><p style={{ marginTop: 8 }}><Link to="/">Back to Home</Link></p></div></section>
}
