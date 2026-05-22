const mongoose = require('mongoose')

const PinSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  descripcion: { type: String, default: '' },
  imagen: { type: String, required: true },
  categoria: {
    type: String,
    enum: ['moda', 'saberes', 'gastronomia', 'tradiciones', 'mitos'],
    required: true
  },
  autor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  etiquetas: [String],
  reactions: {
    nutre: { type: Number, default: 0 },
    inspira: { type: Number, default: 0 },
    identifica: { type: Number, default: 0 },
    emociona: { type: Number, default: 0 },
  },
  savedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  views: { type: Number, default: 0 },
  aprobado: { type: Boolean, default: false },
  pinDelDia: { type: Boolean, default: false },
  region: { type: String, default: '' },
}, { timestamps: true })

module.exports = mongoose.model('Pin', PinSchema)
