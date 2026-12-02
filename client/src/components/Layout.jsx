
import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useSite } from '../SiteContext'
import { waLink } from '../api'
import logo from '../assets/logo.svg'
import {
  Menu,
  X,
  MapPin,
  Phone,
  MessageCircle,
  ChevronRight
} from 'lucide-react'

function Brand() {
  return (
    <Link to="/" className="flex items-center gap-3 min-w-0">
      <img
        src={logo}
        alt="K.D. Computer Institute"
        className="w-12 h-12 md:w-14 md:h-14 object-contain shrink-0"
      />
      <span className="flex flex-col min-w-0">
        <b className="text-[15px] sm:text-lg md:text-xl font-extrabold text-blue-950 whitespace-nowrap">
          <i>K.D.</i> Computer Institute
        </b>
        <small className="text-[10px] sm:text-xs text-gray-500">
          Learn Today, Practice Today. Lead Tomorrow.
        </small>
      </span>
    </Link>
  )
}

export default function Layout() {
  const { info, error } = useSite()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
    window.scrollTo(0, 0)
  }, [pathname])

  const links = [
    ['/', 'Home'],
    ['/about', 'About Us'],
    ['/courses', 'Courses'],
    ['/facilities', 'Facilities'],
    ['/gallery', 'Gallery'],
    ['/contact', 'Contact']
  ]

  return (
    <div className="min-h-screen flex flex-col bg-white">

      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-white shadow-md">

        <div className="max-w-7xl mx-auto px-4 lg:px-6">

          <div className="flex items-center justify-between min-h-[76px] gap-3">

            <Brand />

            {/* DESKTOP NAVIGATION */}
            <nav className="hidden lg:flex items-center gap-1">

              {links.map(([to, label]) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                      isActive
                        ? 'bg-blue-50 text-blue-700'
                        : 'text-gray-700 hover:text-blue-700 hover:bg-gray-50'
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}

              <Link
                to="/admission"
                className="ml-2 px-5 py-3 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-bold text-sm shadow-md transition-all"
              >
                Apply Now <ChevronRight className="inline w-4 h-4" />
              </Link>

            </nav>

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-label="Toggle navigation"
              aria-expanded={open}
              className="lg:hidden flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold shadow-md transition-all active:scale-95"
            >
              {open ? <X size={21} /> : <Menu size={21} />}
            </button>

          </div>

          {/* MOBILE NAVIGATION */}
          <div
            className={`lg:hidden overflow-hidden transition-all duration-300 ${
              open ? 'max-h-[500px] opacity-100 pb-4' : 'max-h-0 opacity-0'
            }`}
          >
            <nav className="flex flex-col gap-1 border-t border-gray-100 pt-3">

              {links.map(([to, label]) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-lg font-semibold text-sm transition-colors ${
                      isActive
                        ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-700'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}

              <Link
                to="/admission"
                className="mt-2 text-center bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 rounded-lg"
              >
                Apply Now
              </Link>

            </nav>
          </div>

        </div>
      </header>

      {/* ERROR MESSAGE */}
      {error && (
        <div className="max-w-7xl w-full mx-auto px-4 mt-4">
          <div className="p-3 bg-red-50 text-red-700 border border-red-200 rounded-lg">
            {error}
          </div>
        </div>
      )}

      {/* PAGE CONTENT */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-gray-300">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

            {/* BRAND */}
            <div>
              <div className="bg-white inline-block p-3 rounded-xl mb-4">
                <Brand />
              </div>

              <p className="text-sm leading-7 text-gray-400 mt-2">
                Learn Today, Practice Today. Lead Tomorrow.
                Join K.D. Computer Institute and build your
                future with practical computer education.
              </p>
            </div>

            {/* QUICK LINKS */}
            <div>
              <h3 className="text-white text-lg font-bold mb-5">
                Quick Links
              </h3>

              <div className="flex flex-col gap-3">

                {links.map(([to, label]) => (
                  <Link
                    key={to}
                    to={to}
                    className="flex items-center gap-2 text-sm hover:text-blue-400 transition-colors"
                  >
                    <ChevronRight size={15} />
                    {label}
                  </Link>
                ))}

                <Link
                  to="/admission"
                  className="flex items-center gap-2 text-sm hover:text-blue-400"
                >
                  <ChevronRight size={15} />
                  Admission
                </Link>

              </div>
            </div>

            {/* CONTACT */}
            <div>
              <h3 className="text-white text-lg font-bold mb-5">
                Contact Us
              </h3>

              <div className="flex flex-col gap-5 text-sm">

                <div className="flex items-start gap-3">
                  <MapPin className="text-blue-400 shrink-0" size={20} />
                  <span>{info.address}</span>
                </div>

                {info.contacts?.map((c, i) => (
                  <div key={c.phone || i} className="flex items-center gap-3">
                    <Phone className="text-blue-400 shrink-0" size={19} />
                    <div>
                      <span className="text-gray-400">{c.name}: </span>
                      <a
                        href={`tel:${c.phone}`}
                        className="hover:text-blue-400"
                      >
                        {c.phone}
                      </a>
                    </div>
                  </div>
                ))}

                <a
                  href={waLink(info.whatsapp, 'Hello K.D. Computer Institute')}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-lg font-semibold w-fit transition-all"
                >
                  <MessageCircle size={19} />
                  WhatsApp Us
                </a>

              </div>
            </div>

          </div>

          {/* COPYRIGHT */}
          <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-center text-xs text-gray-400">

            <p>
              © {new Date().getFullYear()} {info.name}. All Rights Reserved.
            </p>

            <div className="flex gap-5">
              <Link to="/admin" className="hover:text-white">
                Admin Login
              </Link>
              <Link to="/contact" className="hover:text-white">
                Contact
              </Link>
            </div>

          </div>

        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        className="fixed bottom-5 right-5 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-xl hover:scale-110 transition-all"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        href={waLink(info.whatsapp, 'Hello K.D. Computer Institute')}
      >
        <MessageCircle size={29} />
      </a>

    </div>
  )
}

export function PageHead({ title, sub }) {
  return (
    <div className="bg-blue-950 text-white py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl md:text-4xl font-extrabold">
          {title}
        </h1>
        {sub && (
          <p className="text-blue-100 mt-3 text-sm md:text-base">
            {sub}
          </p>
        )}
      </div>
    </div>
  )
}
