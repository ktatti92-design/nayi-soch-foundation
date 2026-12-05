import jwt from 'jsonwebtoken'
import { Admin } from '../models/index.js'

export async function requireAdmin(req, res, next) {
  const header = req.headers.authorization || ''
  const token = header.startsWith('Bearer ') ? header.slice(7) : null
  if (!token) return res.status(401).json({ message: 'Authentication required.' })
  if (!process.env.JWT_SECRET) return res.status(500).json({ message: 'Authentication is not configured.' })

  let decoded
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET)
  } catch {
    return res.status(401).json({ message: 'Session invalid or expired. Please sign in again.' })
  }

  try {
    const admin = await Admin.findById(decoded.id).select('passwordChangedAt').lean()
    if (!admin) return res.status(401).json({ message: 'Administrator account no longer exists.' })
    if (admin.passwordChangedAt && decoded.iat * 1000 < new Date(admin.passwordChangedAt).getTime()) {
      return res.status(401).json({ message: 'Your session has been invalidated. Please sign in again.' })
    }
    req.admin = decoded
    return next()
  } catch (error) {
    return next(error)
  }
}
