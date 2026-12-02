import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { api } from './api'

const Ctx = createContext(null)
export const useSite = () => useContext(Ctx)

export const FALLBACK_INFO = {
  name: 'K.D. Computer Institute', tagline: 'Learn Today. Practice Today. Lead Tomorrow.',
  address: 'Ranipur Chauraha, Mariahu, Jaunpur, Uttar Pradesh, India.', whatsapp: '917408521950',
  contacts: [{ role: 'Director', name: 'K.D. Sir', phone: '7408521950' }, { role: 'Managing Director', name: 'S.K. Sir', phone: '9415933599' }],
}

export function SiteProvider({ children }) {
  const [info, setInfo] = useState(FALLBACK_INFO)
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const refresh = useCallback(async () => {
    try {
      const [i, c] = await Promise.all([api('/institute').catch(() => FALLBACK_INFO), api('/courses')])
      setInfo(i); setCourses(c); setError('')
    } catch (e) { setError(e.message) } finally { setLoading(false) }
  }, [])
  useEffect(() => { refresh() }, [refresh])

  return <Ctx.Provider value={{ info, courses, loading, error, refresh }}>{children}</Ctx.Provider>
}
