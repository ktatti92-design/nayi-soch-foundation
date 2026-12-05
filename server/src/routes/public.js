import { Router } from 'express'
import { Contact, Volunteer, Donation, Setting } from '../models/index.js'

const router = Router()
const clean = (value, max = 3000) => String(value ?? '').trim().slice(0, max)
const validEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

router.get('/public/settings', async (_req, res, next) => {
  try {
    const docs = await Setting.find().lean()
    const settings = Object.fromEntries(docs.map((doc) => [doc.key, doc.value]))
    res.json({ settings })
  } catch (error) { next(error) }
})

router.post('/contacts', async (req, res, next) => {
  try {
    const name = clean(req.body.name, 120)
    const email = clean(req.body.email, 180).toLowerCase()
    const message = clean(req.body.message)
    if (!name || !validEmail(email) || !message) {
      return res.status(400).json({ message: 'Please provide your name, a valid email address and a message.' })
    }

    await Contact.create({
      name,
      email,
      subject: clean(req.body.subject, 180),
      message,
      phone: clean(req.body.phone, 40),
      status: 'new',
    })
    res.status(201).json({ message: 'Thank you. Your message has been received by the Foundation.' })
  } catch (error) { next(error) }
})

router.post('/volunteers', async (req, res, next) => {
  try {
    const name = clean(req.body.name, 120)
    const email = clean(req.body.email, 180).toLowerCase()
    if (!name || !validEmail(email)) {
      return res.status(400).json({ message: 'Please provide your name and a valid email address.' })
    }

    await Volunteer.create({
      name,
      email,
      phone: clean(req.body.phone, 40),
      interest: clean(req.body.interest, 120) || 'General volunteering',
      availability: clean(req.body.availability, 120),
      message: clean(req.body.message),
      status: 'new',
    })
    res.status(201).json({ message: 'Thank you for getting involved. Your application has been sent to the Foundation.' })
  } catch (error) { next(error) }
})

router.post('/donations', async (req, res, next) => {
  try {
    const name = clean(req.body.name, 120)
    const email = clean(req.body.email, 180).toLowerCase()
    const numericAmount = Number(req.body.amount)
    if (!name || !validEmail(email) || !Number.isFinite(numericAmount) || numericAmount < 1) {
      return res.status(400).json({ message: 'Please provide your name, a valid email and a contribution amount of at least ₹1.' })
    }

    const mission = ['general', 'education', 'rivers', 'gaushala'].includes(req.body.mission) ? req.body.mission : 'general'
    await Donation.create({
      name,
      email,
      phone: clean(req.body.phone, 40),
      amount: numericAmount,
      mission,
      message: clean(req.body.message, 2000),
      anonymous: req.body.anonymous === true,
      status: 'enquiry',
    })
    res.status(201).json({ message: 'Your donation enquiry has been recorded. No payment has been taken. The Foundation will share verified contribution instructions.' })
  } catch (error) { next(error) }
})

export default router
