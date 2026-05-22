const express = require('express')
const router = express.Router()
const Pin = require('../models/Pin')
const auth = require('../middleware/auth')

// Get all pins (with optional category filter)
router.get('/', async (req, res) => {
  try {
    const { categoria, search, limit = 50 } = req.query
    const query = { aprobado: true }
    if (categoria) query.categoria = categoria
    if (search) query.titulo = { $regex: search, $options: 'i' }
    const pins = await Pin.find(query).populate('autor', 'nombre grado avatar').sort('-createdAt').limit(Number(limit))
    res.json(pins)
  } catch (err) { res.status(500).json({ message: err.message }) }
})

// Get single pin
router.get('/:id', async (req, res) => {
  try {
    const pin = await Pin.findByIdAndUpdate(req.params.id, { $inc: { views: 1 } }, { new: true }).populate('autor', 'nombre grado avatar')
    if (!pin) return res.status(404).json({ message: 'Pin no encontrado' })
    res.json(pin)
  } catch (err) { res.status(500).json({ message: err.message }) }
})

// Create pin
router.post('/', auth, async (req, res) => {
  try {
    const pin = await Pin.create({ ...req.body, autor: req.user._id, aprobado: req.user.isAdmin })
    res.status(201).json(pin)
  } catch (err) { res.status(500).json({ message: err.message }) }
})

// React to pin
router.post('/:id/react', auth, async (req, res) => {
  try {
    const { reaction } = req.body
    const validReactions = ['nutre', 'inspira', 'identifica', 'emociona']
    if (!validReactions.includes(reaction)) return res.status(400).json({ message: 'Reacción inválida' })
    const update = { $inc: { [`reactions.${reaction}`]: 1 } }
    const pin = await Pin.findByIdAndUpdate(req.params.id, update, { new: true })
    res.json(pin.reactions)
  } catch (err) { res.status(500).json({ message: err.message }) }
})

// Save/unsave pin
router.post('/:id/save', auth, async (req, res) => {
  try {
    const pin = await Pin.findById(req.params.id)
    const userId = req.user._id
    const isSaved = pin.savedBy.includes(userId)
    if (isSaved) {
      await Pin.findByIdAndUpdate(req.params.id, { $pull: { savedBy: userId } })
    } else {
      await Pin.findByIdAndUpdate(req.params.id, { $addToSet: { savedBy: userId } })
    }
    res.json({ saved: !isSaved })
  } catch (err) { res.status(500).json({ message: err.message }) }
})

module.exports = router
