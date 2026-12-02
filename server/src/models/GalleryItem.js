import mongoose from 'mongoose'

export const GALLERY_CATEGORIES = ['Computer Lab', 'Classroom', 'Students', 'Practical Training', 'Institute Activities']

const gallerySchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 100 },
  category: { type: String, required: true, enum: GALLERY_CATEGORIES },
  imageUrl: { type: String, trim: true, default: '' }, // empty = demo placeholder
}, { timestamps: true })

export default mongoose.model('GalleryItem', gallerySchema)
