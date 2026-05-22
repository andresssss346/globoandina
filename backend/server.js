const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const http = require('http')
const { Server } = require('socket.io')
require('dotenv').config()

const app = express()
const server = http.createServer(app)

const io = new Server(server, {
  cors: { origin: '*', methods: ['GET', 'POST'] }
})

// Middleware
app.use(cors())
app.use(express.json({ limit: '10mb' }))

// Routes
app.use('/api/auth', require('./routes/auth'))
app.use('/api/pins', require('./routes/pins'))
app.use('/api/quizzes', require('./routes/quizzes'))
app.use('/api/events', require('./routes/events'))
app.use('/api/forums', require('./routes/forums'))
app.use('/api/admin', require('./routes/admin'))

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: '🏔️ GlobAndina API running', timestamp: new Date().toISOString() })
})

// Socket.io - Real-time activity wall
io.on('connection', (socket) => {
  console.log('🔌 User connected:', socket.id)

  socket.on('activity', (data) => {
    io.emit('new_activity', { ...data, timestamp: new Date() })
  })

  socket.on('join_user', (userId) => {
    socket.join(`user_${userId}`)
  })

  socket.on('disconnect', () => {
    console.log('❌ User disconnected:', socket.id)
  })
})

// MongoDB connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/globoandina'

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected')
    const PORT = process.env.PORT || 5000
    server.listen(PORT, () => {
      console.log(`🚀 GlobAndina server running on http://localhost:${PORT}`)
      console.log(`📡 Socket.io ready`)
    })
  })
  .catch(err => {
    console.error('❌ MongoDB error:', err.message)
    console.log('ℹ️  Starting without MongoDB (demo mode)')
    const PORT = process.env.PORT || 5000
    server.listen(PORT, () => {
      console.log(`🚀 GlobAndina server running on http://localhost:${PORT} (demo mode)`)
    })
  })
