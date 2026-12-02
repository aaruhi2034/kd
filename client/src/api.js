const BASE = import.meta.env.VITE_API_URL || '/api'
export const TOKEN_KEY = 'kd_admin_token'

export const getToken = () => { try { return localStorage.getItem(TOKEN_KEY) } catch { return null } }
export const setToken = (t) => { try { t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY) } catch { /* ignore */ } }

export async function api(path, { method = 'GET', body, form, auth = false } = {}) {
  const headers = {}
  if (auth && getToken()) headers.Authorization = 'Bearer ' + getToken()
  if (body) headers['Content-Type'] = 'application/json'
  let res
  try {
    res = await fetch(BASE + path, { method, headers, body: form || (body ? JSON.stringify(body) : undefined) })
  } catch {
    const e = new Error('Cannot reach the server. Please try again later.'); e.network = true; throw e
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    if (res.status === 401 && auth) setToken(null)
    const e = new Error(data.message || 'Request failed'); e.status = res.status; e.errors = data.errors; throw e
  }
  return data
}

export const waLink = (number, text) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`
export const validMobile = (v) => /^[6-9]\d{9}$/.test(v.trim())
export const validEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
export const assetUrl = (u) => (u && u.startsWith('/uploads/') ? (import.meta.env.VITE_ASSET_URL || '') + u : u)
