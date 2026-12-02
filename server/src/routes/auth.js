import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { Admin } from '../models/index.js'
const router=Router()
router.post('/login',async(req,res,next)=>{try{
 const {email,password}=req.body
 if(!email||!password)return res.status(400).json({message:'Email and password are required'})
 const admin=await Admin.findOne({email:String(email).toLowerCase()})
 if(!admin||!(await bcrypt.compare(password,admin.passwordHash)))return res.status(401).json({message:'Invalid email or password'})
 const token=jwt.sign({id:admin._id,email:admin.email,role:admin.role},process.env.JWT_SECRET,{expiresIn:'8h'})
 res.json({token,admin:{name:admin.name,email:admin.email,role:admin.role}})
 }catch(e){next(e)}})
export default router
