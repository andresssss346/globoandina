const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

const UserSchema = new mongoose.Schema({
  nombre: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  grado: { type: String, enum: ['10', '11'], default: '10' },
  codigoAcceso: { type: String, required: true },
  avatar: { type: String, default: '' },
  portada: { type: String, default: '' },
  nivel: { type: String, enum: ['novato', 'explorador', 'guardian', 'maestro'], default: 'novato' },
  puntos: { type: Number, default: 0 },
  insignias: [{ emoji: String, nombre: String, fecha: Date }],
  savedPins: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Pin' }],
  quizzesCompletados: { type: Number, default: 0 },
  isAdmin: { type: Boolean, default: false },
}, { timestamps: true })

UserSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next()
  this.password = await bcrypt.hash(this.password, 12)
  next()
})

UserSchema.methods.comparePassword = function(password) {
  return bcrypt.compare(password, this.password)
}

// Update level based on points
UserSchema.methods.updateLevel = function() {
  if (this.puntos >= 700) this.nivel = 'maestro'
  else if (this.puntos >= 300) this.nivel = 'guardian'
  else if (this.puntos >= 100) this.nivel = 'explorador'
  else this.nivel = 'novato'
}

module.exports = mongoose.model('User', UserSchema)
