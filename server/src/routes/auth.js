import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import rateLimit from 'express-rate-limit'
import Admin from '../models/Admin.js'
import { asyncHandler, HttpError, str } from '../utils/helpers.js'
import { requireAdmin } from '../middleware/auth.js'

const router = Router()
const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 20, standardHeaders: true, legacyHeaders: false, message: { message: 'Too many login attempts. Try again later.' } })

router.post('/login', loginLimiter, asyncHandler(async (req, res) => {
  const email = str(req.body.email, 120).toLowerCase()
  const password = typeof req.body.password === 'string' ? req.body.password : ''
  const admin = await Admin.findOne({ email })
  const ok = admin && (await bcrypt.compare(password, admin.passwordHash))
  if (!ok) throw new HttpError(401, 'Wrong email or password')
  const token = jwt.sign({ id: admin._id, email: admin.email }, process.env.JWT_SECRET, { expiresIn: '12h' })
  res.json({ token, email: admin.email })
}))

router.get('/me', requireAdmin, (req, res) => res.json({ email: req.admin.email }))

export default router
