const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth')

const DEMO_QUIZZES = [
  {
    _id: 'quiz_gastronomia',
    titulo: 'Gastronomía Andina',
    dificultad: 'facil',
    puntajeMax: 50,
    preguntas: [
      { pregunta: '¿Cuál es el cereal sagrado de los Andes?', opciones: ['Trigo', 'Quinua', 'Maíz', 'Arroz'], correcta: 1 },
      { pregunta: '¿Qué es el cuy?', opciones: ['Un plato de pollo', 'Un cobayo/cuy asado', 'Una bebida', 'Un tejido'], correcta: 1 },
    ]
  }
]

router.get('/', async (req, res) => {
  res.json(DEMO_QUIZZES)
})

router.get('/:id', async (req, res) => {
  const quiz = DEMO_QUIZZES.find(q => q._id === req.params.id)
  if (!quiz) return res.status(404).json({ message: 'Quiz no encontrado' })
  res.json(quiz)
})

router.post('/:id/submit', auth, async (req, res) => {
  const { answers } = req.body
  const quiz = DEMO_QUIZZES.find(q => q._id === req.params.id) || DEMO_QUIZZES[0]
  let correct = 0
  quiz.preguntas.forEach((q, i) => {
    if (answers[i] === q.correcta) correct++
  })
  const points = correct * 10
  res.json({ correct, total: quiz.preguntas.length, points })
})

module.exports = router
