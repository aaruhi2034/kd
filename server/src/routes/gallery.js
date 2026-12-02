import { Router } from 'express'
import multer from 'multer'
import crypto from 'crypto'
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'
import GalleryItem, { GALLERY_CATEGORIES } from '../models/GalleryItem.js'
import { asyncHandler, HttpError, str, isId } from '../utils/helpers.js'
import { requireAdmin } from '../middleware/auth.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
export const uploadsDir = path.resolve(__dirname, '../../uploads')
fs.mkdirSync(uploadsDir, { recursive: true })

const EXT = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp' }
const upload = multer({
  storage: multer.diskStorage({
    destination: uploadsDir,
    filename: (_req, file, cb) => cb(null, crypto.randomBytes(12).toString('hex') + EXT[file.mimetype]),
  }),
  limits: { fileSize: 3 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, cb) => (EXT[file.mimetype] ? cb(null, true) : cb(new HttpError(400, 'Only JPG, PNG or WEBP images are allowed'))),
})

const router = Router()

router.get('/', asyncHandler(async (_req, res) => res.json(await GalleryItem.find().sort({ createdAt: -1 }))))

router.post('/', requireAdmin, upload.single('image'), asyncHandler(async (req, res) => {
  const title = str(req.body.title, 100)
  const category = str(req.body.category, 60)
  let imageUrl = req.file ? '/uploads/' + req.file.filename : str(req.body.imageUrl, 500)
  const cleanup = () => req.file && fs.unlink(req.file.path, () => {})
  if (!title) { cleanup(); throw new HttpError(400, 'Title is required') }
  if (!GALLERY_CATEGORIES.includes(category)) { cleanup(); throw new HttpError(400, 'Choose a valid category') }
  if (imageUrl && !req.file && !/^https?:\/\//i.test(imageUrl)) throw new HttpError(400, 'Image URL must start with http:// or https://')
  res.status(201).json(await GalleryItem.create({ title, category, imageUrl }))
}))

router.delete('/:id', requireAdmin, asyncHandler(async (req, res) => {
  if (!isId(req.params.id)) throw new HttpError(400, 'Invalid id')
  const g = await GalleryItem.findByIdAndDelete(req.params.id)
  if (g?.imageUrl?.startsWith('/uploads/')) fs.unlink(path.join(uploadsDir, path.basename(g.imageUrl)), () => {})
  res.json({ ok: true })
}))

export default router
