import 'dotenv/config'
import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import { Admin } from '../src/models/index.js'
if(!process.env.ADMIN_EMAIL||!process.env.ADMIN_PASSWORD||!process.env.JWT_SECRET){console.error('Set ADMIN_EMAIL, ADMIN_PASSWORD and JWT_SECRET in .env');process.exit(1)}
await mongoose.connect(process.env.MONGODB_URI)
const email=process.env.ADMIN_EMAIL.toLowerCase()
const exists=await Admin.findOne({email})
if(exists){console.log('Admin already exists; no changes made.')}
else{
 const passwordHash=await bcrypt.hash(process.env.ADMIN_PASSWORD,12)
 await Admin.create({name:process.env.ADMIN_NAME||'Foundation Administrator',email,passwordHash,role:'super-admin'})
 console.log(`Admin created: ${email}`)
}
await mongoose.disconnect()
