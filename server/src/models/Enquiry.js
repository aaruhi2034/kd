import mongoose from 'mongoose'

const enquirySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  father: { type: String, trim: true, maxlength: 100 },
  mobile: { type: String, required: true, match: /^[6-9]\d{9}$/ },
  email: { type: String, trim: true, lowercase: true, maxlength: 120 },
  dob: { type: Date },
  gender: { type: String, enum: ['Male', 'Female', 'Other', undefined] },
  qualification: { type: String, trim: true, maxlength: 60 },
  address: { type: String, trim: true, maxlength: 300 },
  course: { type: String, trim: true, maxlength: 80 },
  message: { type: String, trim: true, maxlength: 1000 },
  source: { type: String, enum: ['Admission Form', 'Contact Form'], default: 'Admission Form' },
  status: { type: String, enum: ['New', 'Contacted', 'Admitted', 'Closed'], default: 'New' },
}, { timestamps: true })

export default mongoose.model('Enquiry', enquirySchema)
