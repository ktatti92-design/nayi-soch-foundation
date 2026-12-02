import mongoose from 'mongoose'
const { Schema, model } = mongoose
const adminSchema = new Schema({name:{type:String,required:true},email:{type:String,required:true,unique:true,lowercase:true},passwordHash:{type:String,required:true},role:{type:String,default:'super-admin'}},{timestamps:true})
const enquirySchema = new Schema({name:{type:String,required:true,trim:true,maxlength:120},email:{type:String,required:true,lowercase:true,trim:true,maxlength:180},phone:{type:String,trim:true,maxlength:40},subject:{type:String,trim:true,maxlength:180},message:{type:String,trim:true,maxlength:3000}},{timestamps:true})
const volunteerSchema = new Schema({name:{type:String,required:true,trim:true,maxlength:120},email:{type:String,required:true,lowercase:true,trim:true},phone:{type:String,trim:true,maxlength:40},interest:{type:String,default:'Volunteering'},message:{type:String,trim:true,maxlength:3000},status:{type:String,default:'new'}},{timestamps:true})
const donationSchema = new Schema({name:{type:String,required:true,trim:true,maxlength:120},email:{type:String,required:true,lowercase:true,trim:true},phone:{type:String,trim:true,maxlength:40},amount:{type:Number,required:true,min:1},mission:{type:String,enum:['general','education','rivers','gaushala'],default:'general'},message:{type:String,trim:true,maxlength:2000},anonymous:{type:Boolean,default:false},status:{type:String,default:'enquiry'},paymentProvider:{type:String,default:null},transactionId:{type:String,default:null}},{timestamps:true})
const settingsSchema = new Schema({key:{type:String,unique:true,required:true},value:{type:Schema.Types.Mixed,default:{}}},{timestamps:true})
export const Admin = model('Admin',adminSchema)
export const Contact = model('Contact',enquirySchema)
export const Volunteer = model('Volunteer',volunteerSchema)
export const Donation = model('Donation',donationSchema)
export const Setting = model('Setting',settingsSchema)
