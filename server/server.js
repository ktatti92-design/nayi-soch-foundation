import 'dotenv/config'
import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import authRoutes from './src/routes/auth.js'
import publicRoutes from './src/routes/public.js'
import adminRoutes from './src/routes/admin.js'

const app = express()
app.use(helmet())
app.use(cors({ origin: process.env.CLIENT_ORIGIN?.split(',') || 'http://localhost:5173' }))
app.use(express.json({ limit: '1mb' }))
app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, limit: 250, standardHeaders: true, legacyHeaders: false }))
app.use('/api/auth/login', rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: true, legacyHeaders: false, message: { message: 'Too many login attempts. Please try again in 15 minutes.' } }))
app.get('/api/health', (_req,res)=>res.json({status:'ok',service:'Nayi Soch Foundation API'}))
app.use('/api/auth', authRoutes)
app.use('/api', publicRoutes)
app.use('/api/admin', adminRoutes)
app.use((err,_req,res,_next)=>{ console.error(err); res.status(500).json({message:'An unexpected server error occurred.'}) })

const port = process.env.PORT || 5000
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/nayi_soch_foundation')
 .then(()=>app.listen(port,()=>console.log(`API running on ${port}`)))
 .catch(err=>{console.error('MongoDB connection failed:',err.message);process.exit(1)})
