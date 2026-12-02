import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import Enquiry from '../models/Enquiry.js'
import { asyncHandler, HttpError, str, isId, validMobile, validEmail } from '../utils/helpers.js'
import { requireAdmin } from '../middleware/auth.js'

const router = Router()
const submitLimiter = rateLimit({ windowMs: 60 * 60 * 1000, max: 20, standardHeaders: true, legacyHeaders: false, message: { message: 'Too many submissions. Please try again later or call the institute.' } })
const STATUSES = ['New', 'Contacted', 'Admitted', 'Closed']

// Public: admission + contact forms
router.post('/', submitLimiter, asyncHandler(async (req, res) => {
  const b = req.body || {}
  const source = b.source === 'Contact Form' ? 'Contact Form' : 'Admission Form'
  const d = {
    source, name: str(b.name, 100), mobile: str(b.mobile, 10), message: str(b.message, 1000),
    father: str(b.father, 100), email: str(b.email, 120), dob: str(b.dob, 10), gender: str(b.gender, 10),
    qualification: str(b.qualification, 60), address: str(b.address, 300), course: str(b.course, 80),
  }
  const e = {}
  if (!d.name) e.name = 'Name is required'
  if (!d.mobile) e.mobile = 'Mobile number is required'
  else if (!validMobile(d.mobile)) e.mobile = 'Enter a valid 10-digit mobile number'
  if (source === 'Contact Form') {
    if (!d.message) e.message = 'Please write a message'
  } else {
    if (!d.father) e.father = "Father's name is required"
    if (d.email && !validEmail(d.email)) e.email = 'Enter a valid email'
    if (!d.dob || Number.isNaN(Date.parse(d.dob))) e.dob = 'Date of birth is required'
    else if (new Date(d.dob) > new Date()) e.dob = 'Date cannot be in the future'
    if (!['Male', 'Female', 'Other'].includes(d.gender)) e.gender = 'Select gender'
    if (!d.address) e.address = 'Full address is required'
    if (!d.qualification) e.qualification = 'Select qualification'
    if (!d.course) e.course = 'Select a course'
  }
  if (Object.keys(e).length) throw new HttpError(400, 'Please correct the highlighted fields', e)
  if (!d.dob) delete d.dob
  if (!d.gender) delete d.gender
  const doc = await Enquiry.create(d)
  res.status(201).json({ id: doc._id, ref: 'E' + doc._id.toString().slice(-6).toUpperCase() })
}))

// Admin
router.get('/stats', requireAdmin, asyncHandler(async (_req, res) => {
  const start = new Date(); start.setHours(0, 0, 0, 0)
  const [total, fresh, today] = await Promise.all([
    Enquiry.countDocuments(), Enquiry.countDocuments({ status: 'New' }), Enquiry.countDocuments({ createdAt: { $gte: start } }),
  ])
  res.json({ total, new: fresh, today })
}))

router.get('/', requireAdmin, asyncHandler(async (req, res) => {
  const limit = Math.min(parseInt(req.query.limit) || 200, 500)
  res.json(await Enquiry.find().sort({ createdAt: -1 }).limit(limit))
}))

router.patch('/:id', requireAdmin, asyncHandler(async (req, res) => {
  if (!isId(req.params.id)) throw new HttpError(400, 'Invalid id')
  if (!STATUSES.includes(req.body.status)) throw new HttpError(400, 'Invalid status')
  const e = await Enquiry.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true })
  if (!e) throw new HttpError(404, 'Enquiry not found')
  res.json(e)
}))

router.delete('/:id', requireAdmin, asyncHandler(async (req, res) => {
  if (!isId(req.params.id)) throw new HttpError(400, 'Invalid id')
  await Enquiry.findByIdAndDelete(req.params.id)
  res.json({ ok: true })
}))

export default router
