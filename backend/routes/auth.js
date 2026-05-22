const express = require('express')
const router = express.Router()
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')

const VALID_CODES = (process.env.INSTITUTIONAL_CODES || 'SANMATEO2024').split(',')
const JWT_SECRET = process.env.JWT_SECRET || 'globoandina_secret_key_2024'

// In-memory user store (demo mode when MongoDB is unavailable)
const demoUsers = []

let User = null
let mongoAvailable = false

// Try to load mongoose User model
try {
  const mongoose = require('mongoose')
  User = require('../models/User')
  mongoose.connection.on('connected', () => { mongoAvailable = true })
  mongoose.connection.on('disconnected', () => { mongoAvailable = false })
  // Check if already connected
  if (mongoose.connection.readyState === 1) mongoAvailable = true
} catch (e) {
  mongoAvailable = false
}

function makeToken(id) {
  return jwt.sign({ id }, JWT_SECRET, { expiresIn: '7d' })
}

function safeUser(u) {
  return { _id: u._id || u.id, nombre: u.nombre, email: u.email, grado: u.grado, nivel: u.nivel || 'novato', puntos: u.puntos || 0, avatar: u.avatar || '', isAdmin: u.isAdmin || false }
}

// Register
router.post('/register', async (req, res) => {
  try {
    const { nombre, email, password, codigoAcceso, grado } = req.body

    if (!nombre || !email || !password || !codigoAcceso) {
      return res.status(400).json({ message: 'Todos los campos son requeridos.' })
    }

    if (!VALID_CODES.includes(codigoAcceso?.toUpperCase())) {
      return res.status(400).json({ message: 'Código institucional inválido. Usa: SANMATEO2024' })
    }

    if (mongoAvailable && User) {
      // Real MongoDB mode
      const exists = await User.findOne({ email })
      if (exists) return res.status(400).json({ message: 'Este correo ya está registrado.' })
      const user = await User.create({ nombre, email, password, codigoAcceso: codigoAcceso.toUpperCase(), grado })
      const token = makeToken(user._id)
      return res.status(201).json({ token, user: safeUser(user) })
    }

    // Demo mode - in memory
    const exists = demoUsers.find(u => u.email === email.toLowerCase())
    if (exists) return res.status(400).json({ message: 'Este correo ya está registrado.' })

    const hashedPass = await bcrypt.hash(password, 12)
    const newUser = {
      id: Date.now().toString(),
      nombre,
      email: email.toLowerCase(),
      password: hashedPass,
      grado: grado || '10',
      codigoAcceso: codigoAcceso.toUpperCase(),
      nivel: 'novato',
      puntos: 0,
      avatar: '',
      isAdmin: false,
    }
    demoUsers.push(newUser)

    const token = makeToken(newUser.id)
    return res.status(201).json({ token, user: safeUser(newUser) })

  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ message: 'Email y contraseña son requeridos.' })
    }

    if (mongoAvailable && User) {
      // Real MongoDB mode
      const user = await User.findOne({ email })
      if (!user || !(await user.comparePassword(password))) {
        return res.status(401).json({ message: 'Credenciales incorrectas.' })
      }
      const token = makeToken(user._id)
      return res.json({ token, user: safeUser(user) })
    }

    // Demo mode - in memory
    const user = demoUsers.find(u => u.email === email.toLowerCase())
    if (!user) return res.status(401).json({ message: 'Credenciales incorrectas.' })

    const match = await bcrypt.compare(password, user.password)
    if (!match) return res.status(401).json({ message: 'Credenciales incorrectas.' })

    const token = makeToken(user.id)
    return res.json({ token, user: safeUser(user) })

  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router
