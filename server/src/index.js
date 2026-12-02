import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'
import { connectDB } from './config/db.js'
import { seedIfEmpty } from './seed.js'
import { notFound, errorHandler } from './middleware/error.js'
import authRoutes from './routes/auth.js'
import courseRoutes from './routes/courses.js'
import enquiryRoutes from './routes/enquiries.js'
import galleryRoutes, { uploadsDir } from './routes/gallery.js'
import instituteRoutes from './routes/institute.js'

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 16) {
  console.error('JWT_SECRET is missing or too short. Set a long random value in server/.env')
  process.exit(1)
}

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
app.set('trust proxy', 1)
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
  contentSecurityPolicy: { directives: { 'frame-src': ['https://www.google.com'], 'img-src': ["'self'", 'data:', 'https:'] } },
}))
app.use(cors({ origin: process.env.CLIENT_ORIGIN ? process.env.CLIENT_ORIGIN.split(',').map((s) => s.trim()) : false }))
app.use(express.json({ limit: '50kb' }))
if (process.env.NODE_ENV !== 'test') app.use(morgan('dev'))

app.get('/api/health', (_req, res) => res.json({ ok: true }))
app.use('/api/auth', authRoutes)
app.use('/api/courses', courseRoutes)
app.use('/api/enquiries', enquiryRoutes)
app.use('/api/gallery', galleryRoutes)
app.use('/api/institute', instituteRoutes)
app.use('/uploads', express.static(uploadsDir))
app.use('/api', notFound)

// Production: serve the built React app
const dist = path.resolve(__dirname, '../../client/dist')
if (fs.existsSync(dist)) {
  app.use(express.static(dist))
  app.use((req, res, next) => (req.method === 'GET' ? res.sendFile(path.join(dist, 'index.html')) : next()))
}
app.use(errorHandler)

const port = process.env.PORT || 5000
connectDB()
  .then(seedIfEmpty)
  .then(() => app.listen(port, () => console.log(`Server running on http://localhost:${port}`)))
  .catch((e) => { console.error(e.message); process.exit(1) })
