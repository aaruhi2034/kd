import mongoose from 'mongoose'

export const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next)

export class HttpError extends Error {
  constructor(status, message, errors) { super(message); this.status = status; this.errors = errors }
}

export const slugify = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
export const isId = (id) => mongoose.isValidObjectId(id)
export const str = (v, max = 500) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
export const validMobile = (v) => /^[6-9]\d{9}$/.test(v)
export const validEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
