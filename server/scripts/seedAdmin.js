import 'dotenv/config'
import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import { Admin } from '../src/models/index.js'

const username = String(process.env.ADMIN_USERNAME || 'admin123').trim().toLowerCase()
const email = String(process.env.ADMIN_EMAIL || `${username}@nsyu.local`).trim().toLowerCase()
const password = String(process.env.ADMIN_PASSWORD || '12345678')

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  console.error('Set JWT_SECRET in server/.env to a random value of at least 32 characters.')
  process.exit(1)
}

if (password.length < 8) {
  console.error('ADMIN_PASSWORD must contain at least 8 characters.')
  process.exit(1)
}

try {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/nayi_soch_foundation')

  const existing = await Admin.findOne({ $or: [{ username }, { email }] })
  if (existing) {
    console.log('An administrator with this username/email already exists; no changes made.')
  } else {
    const passwordHash = await bcrypt.hash(password, 12)
    await Admin.create({
      name: process.env.ADMIN_NAME || 'Foundation Administrator',
      username,
      email,
      passwordHash,
      role: 'super-admin',
    })
    console.log(`Admin created successfully. Login ID: ${username}`)
  }
} catch (error) {
  console.error('Could not seed administrator:', error.message)
  process.exitCode = 1
} finally {
  await mongoose.disconnect().catch(() => {})
}
