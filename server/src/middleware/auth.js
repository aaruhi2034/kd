import jwt from 'jsonwebtoken'
import { HttpError } from '../utils/helpers.js'

export function requireAdmin(req, _res, next) {
  const h = req.headers.authorization || ''
  const token = h.startsWith('Bearer ') ? h.slice(7) : null
  if (!token) return next(new HttpError(401, 'Login required'))
  try {
    req.admin = jwt.verify(token, process.env.JWT_SECRET)
    next()
  } catch {
    next(new HttpError(401, 'Session expired. Please login again.'))
  }
}
