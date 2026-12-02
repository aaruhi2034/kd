import mongoose from 'mongoose'

const instituteSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  tagline: { type: String, trim: true },
  address: { type: String, required: true, trim: true },
  whatsapp: { type: String, required: true, match: /^91\d{10}$/ },
  contacts: [{ role: String, name: String, phone: { type: String, match: /^\d{10}$/ }, _id: false }],
}, { timestamps: true })

export default mongoose.model('Institute', instituteSchema)
