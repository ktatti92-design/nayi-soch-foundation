import { Router } from 'express'
import { Contact, Volunteer, Donation, Setting } from '../models/index.js'
const router=Router()
const clean=(v,max=3000)=>String(v||'').trim().slice(0,max)
router.get('/public/settings',async(_req,res,next)=>{try{
 const docs=await Setting.find()
 const settings=Object.fromEntries(docs.map(d=>[d.key,d.value]))
 res.json({settings})
 }catch(e){next(e)}})
router.post('/contacts',async(req,res,next)=>{try{
 const {name,email,message}=req.body
 if(!clean(name,120)||!clean(email,180)||!clean(message))return res.status(400).json({message:'Name, email and message are required'})
 await Contact.create({name:clean(name,120),email:clean(email,180),subject:clean(req.body.subject,180),message:clean(message),phone:clean(req.body.phone,40)})
 res.status(201).json({message:'Thank you. Your message has been received.'})
 }catch(e){next(e)}})
router.post('/volunteers',async(req,res,next)=>{try{
 const {name,email}=req.body
 if(!clean(name,120)||!clean(email,180))return res.status(400).json({message:'Name and email are required'})
 await Volunteer.create({name:clean(name,120),email:clean(email,180),phone:clean(req.body.phone,40),interest:clean(req.body.interest,100),message:clean(req.body.message)})
 res.status(201).json({message:'Thank you. Your volunteer interest has been received.'})
 }catch(e){next(e)}})
router.post('/donations',async(req,res,next)=>{try{
 const {name,email,amount}=req.body
 const numericAmount=Number(amount)
 if(!clean(name,120)||!clean(email,180)||!Number.isFinite(numericAmount)||numericAmount<1)return res.status(400).json({message:'Please provide your name, a valid email and a contribution amount.'})
 const mission=['general','education','rivers','gaushala'].includes(req.body.mission)?req.body.mission:'general'
 await Donation.create({name:clean(name,120),email:clean(email,180),phone:clean(req.body.phone,40),amount:numericAmount,mission,message:clean(req.body.message,2000),anonymous:Boolean(req.body.anonymous),status:'enquiry'})
 res.status(201).json({message:'Your donation enquiry has been recorded. No payment has been taken. The Foundation will share verified contribution instructions.'})
 }catch(e){next(e)}})
export default router
