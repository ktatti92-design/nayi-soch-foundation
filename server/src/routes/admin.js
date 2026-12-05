import { Router } from 'express'
import bcrypt from 'bcryptjs'
import mongoose from 'mongoose'
import { requireAdmin } from '../middleware/auth.js'
import { Admin, Contact, Volunteer, Donation, Setting } from '../models/index.js'

const router = Router()
router.use(requireAdmin)

const escapeRegex = (value = '') => String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const validId = (id) => mongoose.isValidObjectId(id)

function listFilter(req, searchableFields, allowedStatuses) {
  const clauses = []
  const status = String(req.query.status || '').trim()
  const query = String(req.query.q || '').trim()

  if (status && status !== 'all' && allowedStatuses.includes(status)) {
    // Older contact records did not have a status field; treat them as new.
    clauses.push(status === 'new'
      ? { $or: [{ status: 'new' }, { status: { $exists: false } }] }
      : { status })
  }
  if (query) {
    const regex = new RegExp(escapeRegex(query), 'i')
    clauses.push({ $or: searchableFields.map((field) => ({ [field]: regex })) })
  }
  if (clauses.length === 1) return clauses[0]
  if (clauses.length > 1) return { $and: clauses }
  return {}
}

async function listRecords(Model, req, fields, statuses) {
  const page = Math.max(1, Number.parseInt(req.query.page || '1', 10) || 1)
  const limit = Math.min(500, Math.max(1, Number.parseInt(req.query.limit || '300', 10) || 300))
  const filter = listFilter(req, fields, statuses)
  const [items, total] = await Promise.all([
    Model.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
    Model.countDocuments(filter),
  ])
  return { items, total, page, limit }
}

router.get('/dashboard', async (_req, res, next) => {
  try {
    const [contacts, newContacts, volunteers, newVolunteers, donations, receivedDonations, receivedTotal, recentContacts, recentVolunteers, recentDonations] = await Promise.all([
      Contact.countDocuments(),
      Contact.countDocuments({ $or: [{ status: 'new' }, { status: { $exists: false } }] }),
      Volunteer.countDocuments(),
      Volunteer.countDocuments({ $or: [{ status: 'new' }, { status: { $exists: false } }] }),
      Donation.countDocuments(),
      Donation.countDocuments({ status: 'received' }),
      Donation.aggregate([{ $match: { status: 'received' } }, { $group: { _id: null, total: { $sum: '$amount' } } }]),
      Contact.find().sort({ createdAt: -1 }).limit(4).lean(),
      Volunteer.find().sort({ createdAt: -1 }).limit(4).lean(),
      Donation.find().sort({ createdAt: -1 }).limit(4).lean(),
    ])

    const recentActivity = [
      ...recentContacts.map((item) => ({ ...item, recordType: 'enquiry' })),
      ...recentVolunteers.map((item) => ({ ...item, recordType: 'volunteer' })),
      ...recentDonations.map((item) => ({ ...item, recordType: 'donation' })),
    ].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 8)

    res.json({
      counts: {
        contacts,
        newContacts,
        volunteers,
        newVolunteers,
        donations,
        receivedDonations,
        receivedTotal: receivedTotal[0]?.total || 0,
      },
      recentActivity,
    })
  } catch (error) {
    next(error)
  }
})

router.get('/contacts', async (req, res, next) => {
  try {
    res.json(await listRecords(Contact, req, ['name', 'email', 'phone', 'subject', 'message'], ['new', 'in-progress', 'resolved']))
  } catch (error) { next(error) }
})

router.patch('/contacts/:id', async (req, res, next) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ message: 'Invalid enquiry ID.' })
    const update = {}
    if (['new', 'in-progress', 'resolved'].includes(req.body.status)) update.status = req.body.status
    if (typeof req.body.adminNote === 'string') update.adminNote = req.body.adminNote.trim().slice(0, 2000)
    if (!Object.keys(update).length) return res.status(400).json({ message: 'No valid changes were provided.' })
    const item = await Contact.findByIdAndUpdate(req.params.id, { $set: update }, { new: true, runValidators: true })
    if (!item) return res.status(404).json({ message: 'Enquiry not found.' })
    res.json(item)
  } catch (error) { next(error) }
})

router.delete('/contacts/:id', async (req, res, next) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ message: 'Invalid enquiry ID.' })
    const item = await Contact.findByIdAndDelete(req.params.id)
    if (!item) return res.status(404).json({ message: 'Enquiry not found.' })
    res.json({ message: 'Enquiry deleted.' })
  } catch (error) { next(error) }
})

router.get('/volunteers', async (req, res, next) => {
  try {
    res.json(await listRecords(Volunteer, req, ['name', 'email', 'phone', 'interest', 'message'], ['new', 'reviewing', 'contacted', 'accepted', 'closed']))
  } catch (error) { next(error) }
})

router.patch('/volunteers/:id', async (req, res, next) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ message: 'Invalid volunteer ID.' })
    const update = {}
    if (['new', 'reviewing', 'contacted', 'accepted', 'closed'].includes(req.body.status)) update.status = req.body.status
    if (typeof req.body.adminNote === 'string') update.adminNote = req.body.adminNote.trim().slice(0, 2000)
    if (!Object.keys(update).length) return res.status(400).json({ message: 'No valid changes were provided.' })
    const item = await Volunteer.findByIdAndUpdate(req.params.id, { $set: update }, { new: true, runValidators: true })
    if (!item) return res.status(404).json({ message: 'Volunteer application not found.' })
    res.json(item)
  } catch (error) { next(error) }
})

router.delete('/volunteers/:id', async (req, res, next) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ message: 'Invalid volunteer ID.' })
    const item = await Volunteer.findByIdAndDelete(req.params.id)
    if (!item) return res.status(404).json({ message: 'Volunteer application not found.' })
    res.json({ message: 'Volunteer application deleted.' })
  } catch (error) { next(error) }
})

router.get('/donations', async (req, res, next) => {
  try {
    res.json(await listRecords(Donation, req, ['name', 'email', 'phone', 'mission', 'message', 'paymentReference'], ['enquiry', 'contacted', 'received', 'cancelled']))
  } catch (error) { next(error) }
})

router.patch('/donations/:id', async (req, res, next) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ message: 'Invalid donation ID.' })
    const item = await Donation.findById(req.params.id)
    if (!item) return res.status(404).json({ message: 'Donation record not found.' })

    if (req.body.status && !['enquiry', 'contacted', 'received', 'cancelled'].includes(req.body.status)) {
      return res.status(400).json({ message: 'Invalid donation status.' })
    }

    if (typeof req.body.paymentReference === 'string') item.paymentReference = req.body.paymentReference.trim().slice(0, 180)
    if (typeof req.body.adminNote === 'string') item.adminNote = req.body.adminNote.trim().slice(0, 2000)

    if (req.body.status) {
      if (req.body.status === 'received' && !item.paymentReference) {
        return res.status(400).json({ message: 'Add a verified bank reference or receipt number before marking this contribution as received.' })
      }
      item.status = req.body.status
      item.receivedAt = req.body.status === 'received' ? (item.receivedAt || new Date()) : null
    }

    await item.save()
    res.json(item)
  } catch (error) { next(error) }
})

router.delete('/donations/:id', async (req, res, next) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ message: 'Invalid donation ID.' })
    const item = await Donation.findByIdAndDelete(req.params.id)
    if (!item) return res.status(404).json({ message: 'Donation record not found.' })
    res.json({ message: 'Donation record deleted.' })
  } catch (error) { next(error) }
})

router.get('/settings', async (_req, res, next) => {
  try {
    const docs = await Setting.find().lean()
    res.json({ settings: Object.fromEntries(docs.map((doc) => [doc.key, doc.value])) })
  } catch (error) { next(error) }
})

router.patch('/settings', async (req, res, next) => {
  try {
    const allowed = ['contact', 'gaushala', 'social', 'legal']
    const updates = req.body || {}
    const saved = []
    for (const key of allowed) {
      if (Object.hasOwn(updates, key)) {
        saved.push(await Setting.findOneAndUpdate({ key }, { key, value: updates[key] }, { upsert: true, new: true }))
      }
    }
    res.json({ saved })
  } catch (error) { next(error) }
})

router.post('/change-password', async (req, res, next) => {
  try {
    const currentPassword = String(req.body.currentPassword || '')
    const newPassword = String(req.body.newPassword || '')
    if (newPassword.length < 8) return res.status(400).json({ message: 'New password must be at least 8 characters.' })

    const admin = await Admin.findById(req.admin.id)
    if (!admin || !(await bcrypt.compare(currentPassword, admin.passwordHash))) {
      return res.status(400).json({ message: 'Current password is incorrect.' })
    }

    admin.passwordHash = await bcrypt.hash(newPassword, 12)
    admin.passwordChangedAt = new Date()
    await admin.save()
    res.json({ message: 'Password updated. Please sign in again with your new password.' })
  } catch (error) { next(error) }
})

export default router
