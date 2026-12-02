import mongoose from 'mongoose'

export const COURSE_CATEGORIES = ['Diploma Courses', 'Computer Fundamentals', 'Programming', 'Accounting & Business', 'Modern Technology']

const courseSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
  name: { type: String, required: true, trim: true, maxlength: 80 },
  category: { type: String, required: true, enum: COURSE_CATEGORIES },
  description: { type: String, required: true, trim: true, maxlength: 600 },
  learn: { type: [String], default: [] },
  order: { type: Number, default: 0 },
}, { timestamps: true })

export default mongoose.model('Course', courseSchema)
