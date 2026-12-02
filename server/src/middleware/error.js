export function notFound(req, res) {
  res.status(404).json({ message: `Not found: ${req.originalUrl}` })
}

export function errorHandler(err, _req, res, _next) {
  if (err.name === 'ValidationError') return res.status(400).json({ message: 'Invalid data', errors: Object.fromEntries(Object.entries(err.errors).map(([k, v]) => [k, v.message])) })
  if (err.code === 11000) return res.status(409).json({ message: 'Already exists' })
  if (err.name === 'MulterError') return res.status(400).json({ message: err.message })
  const status = err.status || 500
  if (status >= 500) console.error(err)
  res.status(status).json({ message: status >= 500 ? 'Server error' : err.message, errors: err.errors })
}
