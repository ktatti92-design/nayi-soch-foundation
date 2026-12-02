import { Router } from 'express'
import { requireAdmin } from '../middleware/auth.js'
import { Contact, Volunteer, Donation, Setting } from '../models/index.js'
const router=Router()
router.use(requireAdmin)
router.get('/dashboard',async(_req,res,next)=>{try{
 const [contacts,volunteers,donations]=await Promise.all([Contact.countDocuments(),Volunteer.countDocuments(),Donation.countDocuments()])
 res.json({counts:{contacts,volunteers,donationEnquiries:donations}})
 }catch(e){next(e)}})
router.get('/contacts',async(_req,res,next)=>{try{res.json(await Contact.find().sort({createdAt:-1}).limit(300))}catch(e){next(e)}})
router.get('/volunteers',async(_req,res,next)=>{try{res.json(await Volunteer.find().sort({createdAt:-1}).limit(300))}catch(e){next(e)}})
router.get('/donations',async(_req,res,next)=>{try{res.json(await Donation.find().sort({createdAt:-1}).limit(300))}catch(e){next(e)}})
router.patch('/settings',async(req,res,next)=>{try{
 const allowed=['contact','gaushala','social','legal']
 const updates=req.body||{}
 const saved=[]
 for(const key of allowed){if(Object.hasOwn(updates,key)){saved.push(await Setting.findOneAndUpdate({key},{key,value:updates[key]},{upsert:true,new:true}))}}
 res.json({saved})
 }catch(e){next(e)}})
export default router
