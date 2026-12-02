import { Router } from 'express'
import Institute from '../models/Institute.js'
import { asyncHandler, HttpError, str } from '../utils/helpers.js'
import { requireAdmin } from '../middleware/auth.js'

const router = Router()

router.get('/', asyncHandler(async (_req, res) => {
  const i = await Institute.findOne()
  if (!i) throw new HttpError(404, 'Institute info not set')
  res.json(i)
}))

router.put('/', requireAdmin, asyncHandler(async (req, res) => {
  const b = req.body || {}
  const contacts = Array.isArray(b.contacts) ? b.contacts.slice(0, 4).map((c) => ({ role: str(c.role, 40), name: str(c.name, 60), phone: str(c.phone, 10) })) : []
  const e = {}
  if (!str(b.name, 100)) e.name = 'Name is required'
  if (!str(b.address, 300)) e.address = 'Address is required'
  if (contacts.some((c) => !/^\d{10}$/.test(c.phone))) e.contacts = 'Phone numbers must be 10 digits'
  if (Object.keys(e).length) throw new HttpError(400, 'Invalid data', e)
  const data = { name: str(b.name, 100), tagline: str(b.tagline, 150), address: str(b.address, 300), contacts, whatsapp: '91' + contacts[0]?.phone }
  const i = await Institute.findOneAndUpdate({}, data, { new: true, upsert: true, runValidators: true })
  res.json(i)
}))

export default router
