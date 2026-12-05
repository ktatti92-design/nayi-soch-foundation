import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { Admin } from '../models/index.js'

const router = Router()

router.post('/login', async (req, res, next) => {
  try {
    const loginId = String(req.body.loginId || req.body.username || req.body.email || '').trim().toLowerCase()
    const password = String(req.body.password || '')

    if (!loginId || !password) {
      return res.status(400).json({ message: 'Login ID and password are required.' })
    }

    const admin = await Admin.findOne({
      $or: [{ username: loginId }, { email: loginId }],
    })

    if (!admin || !(await bcrypt.compare(password, admin.passwordHash))) {
      return res.status(401).json({ message: 'Incorrect login ID or password.' })
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ message: 'Admin authentication is not configured on the server.' })
    }

    const token = jwt.sign(
      { id: admin._id.toString(), username: admin.username || admin.email, email: admin.email, role: admin.role },
      process.env.JWT_SECRET,
      { expiresIn: '8h' },
    )

    res.json({
      token,
      admin: {
        name: admin.name,
        username: admin.username || admin.email,
        email: admin.email,
        role: admin.role,
      },
    })
  } catch (error) {
    next(error)
  }
})

export default router
