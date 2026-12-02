import bcrypt from 'bcryptjs'
import Course from './models/Course.js'
import Institute from './models/Institute.js'
import GalleryItem, { GALLERY_CATEGORIES } from './models/GalleryItem.js'
import Admin from './models/Admin.js'
import { courses } from './data/courses.js'

export async function seedIfEmpty() {
  if ((await Course.countDocuments()) === 0) { await Course.insertMany(courses); console.log('Seeded courses') }
  if ((await Institute.countDocuments()) === 0) {
    await Institute.create({
      name: 'K.D. Computer Institute', tagline: 'Learn Today. Practice Today. Lead Tomorrow.',
      address: 'Ranipur Chauraha, Mariahu, Jaunpur, Uttar Pradesh, India.', whatsapp: '917408521950',
      contacts: [{ role: 'Director', name: 'K.D. Sir', phone: '7408521950' }, { role: 'Managing Director', name: 'S.K. Sir', phone: '9415933599' }],
    })
    console.log('Seeded institute info')
  }
  if ((await GalleryItem.countDocuments()) === 0) {
    // imageUrl is empty => demo placeholder boxes until real photographs are uploaded in /admin
    await GalleryItem.insertMany(GALLERY_CATEGORIES.flatMap((c) => [1, 2, 3].map((n) => ({ title: `${c} ${n}`, category: c }))))
    console.log('Seeded demo gallery')
  }
  if ((await Admin.countDocuments()) === 0) {
    const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env
    if (!ADMIN_EMAIL || !ADMIN_PASSWORD || ADMIN_PASSWORD.length < 8) {
      console.warn('No admin account yet. Set ADMIN_EMAIL and ADMIN_PASSWORD (min 8 chars) in .env and restart.')
    } else {
      await Admin.create({ email: ADMIN_EMAIL, passwordHash: await bcrypt.hash(ADMIN_PASSWORD, 12) })
      console.log('Created admin account for', ADMIN_EMAIL)
    }
  }
}

// `npm run seed`
if (process.argv[1] && process.argv[1].endsWith('seed.js')) {
  const { default: dotenv } = await import('dotenv'); dotenv.config()
  const { connectDB } = await import('./config/db.js')
  await connectDB(); await seedIfEmpty(); process.exit(0)
}
