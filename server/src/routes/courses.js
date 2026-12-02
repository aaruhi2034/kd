import { Router } from 'express'
import Course, { COURSE_CATEGORIES } from '../models/Course.js'
import { asyncHandler, HttpError, slugify, str, isId } from '../utils/helpers.js'
import { requireAdmin } from '../middleware/auth.js'

const router = Router()

function clean(body) {
  const learn = Array.isArray(body.learn) ? body.learn.map((l) => str(l, 120)).filter(Boolean).slice(0, 8) : undefined
  const out = { name: str(body.name, 80), category: str(body.category, 60), description: str(body.description, 600) }
  if (learn) out.learn = learn
  return out
}
function check(d) {
  const errors = {}
  if (!d.name) errors.name = 'Name is required'
  if (!COURSE_CATEGORIES.includes(d.category)) errors.category = 'Choose a valid category'
  if (!d.description) errors.description = 'Description is required'
  if (Object.keys(errors).length) throw new HttpError(400, 'Invalid data', errors)
}

router.get('/', asyncHandler(async (_req, res) => res.json(await Course.find().sort({ order: 1, name: 1 }))))

router.get('/:slug', asyncHandler(async (req, res) => {
  const c = await Course.findOne({ slug: req.params.slug.toLowerCase() })
  if (!c) throw new HttpError(404, 'Course not found')
  res.json(c)
}))

router.post('/', requireAdmin, asyncHandler(async (req, res) => {
  const d = clean(req.body); check(d)
  let slug = slugify(d.name) || 'course'
  if (await Course.exists({ slug })) slug += '-' + Date.now().toString().slice(-4)
  const last = await Course.findOne().sort({ order: -1 })
  const c = await Course.create({ ...d, slug, order: (last?.order || 0) + 1, learn: d.learn?.length ? d.learn : ['Concepts and basics', 'Practical training', 'Weekly tests', 'Course materials'] })
  res.status(201).json(c)
}))

router.put('/:id', requireAdmin, asyncHandler(async (req, res) => {
  if (!isId(req.params.id)) throw new HttpError(400, 'Invalid id')
  const d = clean(req.body); check(d)
  const c = await Course.findByIdAndUpdate(req.params.id, d, { new: true, runValidators: true })
  if (!c) throw new HttpError(404, 'Course not found')
  res.json(c)
}))

router.delete('/:id', requireAdmin, asyncHandler(async (req, res) => {
  if (!isId(req.params.id)) throw new HttpError(400, 'Invalid id')
  const c = await Course.findByIdAndDelete(req.params.id)
  if (!c) throw new HttpError(404, 'Course not found')
  res.json({ ok: true })
}))

export default router
