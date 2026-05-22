import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, XCircle, ArrowRight, Trophy, Zap } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import api from '../utils/api'

const DEMO_QUIZZES = {
  default: {
    titulo: 'Cultura Andina General',
    descripcion: 'Pon a prueba tus conocimientos sobre la cultura andina.',
    preguntas: [
      {
        pregunta: '¿Cuál es el símbolo más representativo de la cosmovisión andina?',
        opciones: ['El Inti', 'La Chacana', 'La Pachamama', 'El Condor'],
        correcta: 1,
        explicacion: 'La Chacana (Cruz Andina) representa la cosmovisión y filosofía del mundo andino en 4 dimensiones.'
      },
      {
        pregunta: '¿Qué significa "Pachamama" en quechua?',
        opciones: ['Madre Agua', 'Madre Tierra', 'Madre Universo', 'Gran Espíritu'],
        correcta: 1,
        explicacion: 'Pachamama significa "Madre Tierra" en quechua y es la divinidad femenina más importante de los Andes.'
      },
      {
        pregunta: '¿Cuál es el cereal sagrado de los Andes?',
        opciones: ['Maíz', 'Quinua', 'Trigo', 'Arroz'],
        correcta: 1,
        explicacion: 'La quinua era conocida como "grano de oro" o "madre de todos los granos" en el mundo andino.'
      },
      {
        pregunta: '¿Qué es el Inti Raymi?',
        opciones: ['Un tejido andino', 'La fiesta del sol', 'Un plato típico', 'Un mito andino'],
        correcta: 1,
        explicacion: 'El Inti Raymi es la "Fiesta del Sol", una de las celebraciones más importantes del mundo andino.'
      },
      {
        pregunta: '¿El Condor del Andes simboliza...?',
        opciones: ['La sabiduría', 'El poder y la libertad', 'La fertilidad', 'El agua'],
        correcta: 1,
        explicacion: 'El Cóndor representa el poder, la libertad y es el ave sagrada que conecta el mundo de los vivos con el mundo espiritual.'
      },
    ]
  }
}

export default function Quiz() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, updateUser } = useAuth()

  const [quiz] = useState(DEMO_QUIZZES.default)
  const [currentQ, setCurrentQ] = useState(0)
  const [selected, setSelected] = useState(null)
  const [showResult, setShowResult] = useState(false)
  const [answers, setAnswers] = useState([])
  const [finished, setFinished] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [particles, setParticles] = useState([])

  const question = quiz.preguntas[currentQ]
  const totalQ = quiz.preguntas.length
  const progress = ((currentQ) / totalQ) * 100
  const score = answers.filter(a => a.correct).length

  const selectAnswer = (idx) => {
    if (selected !== null) return
    const isCorrect = idx === question.correcta
    setSelected(idx)
    setShowResult(true)
    setAnswers(prev => [...prev, { correct: isCorrect }])

    if (isCorrect) {
      // Create 20 random particles
      setParticles([...Array(20)].map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        color: ['#D4AC0D', '#C0392B', '#1A3A5C', '#2ECC71', '#A569BD'][i % 5],
      })))
      setTimeout(() => setParticles([]), 2000)
    }
  }

  const nextQuestion = () => {
    if (currentQ + 1 >= totalQ) {
      setFinished(true)
      if (score >= totalQ * 0.8) setShowConfetti(true)
    } else {
      setCurrentQ(p => p + 1)
      setSelected(null)
      setShowResult(false)
    }
  }

  const percent = Math.round((score / totalQ) * 100)

  if (finished) {
    return (
      <div className="min-h-screen flex items-center justify-center mesh-bg p-4 pt-20">
        {/* Confetti particles */}
        {showConfetti && [...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="fixed w-2 h-2 rounded-full pointer-events-none"
            style={{
              background: ['#D4AC0D', '#C0392B', '#2ECC71', '#A569BD', '#5DADE2'][i % 5],
              left: `${Math.random() * 100}%`,
              top: '-10px',
            }}
            animate={{ y: [0, window.innerHeight + 50], x: [(Math.random() - 0.5) * 200], rotate: [0, 720] }}
            transition={{ duration: 1.5 + Math.random(), delay: Math.random() * 0.5 }}
          />
        ))}

        <motion.div
          className="glass-card p-8 text-center max-w-md w-full"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
        >
          <motion.div
            className="text-7xl mb-4"
            animate={{ rotate: [0, -10, 10, 0] }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {percent >= 80 ? '🏆' : percent >= 60 ? '🥈' : '📚'}
          </motion.div>
          <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: 'Space Grotesk' }}>
            {percent >= 80 ? '¡Maestro Cultural!' : percent >= 60 ? '¡Buen trabajo!' : 'Sigue aprendiendo'}
          </h2>
          <p className="text-white/60 mb-6">{score} de {totalQ} respuestas correctas</p>

          {/* Score circle */}
          <div className="relative w-32 h-32 mx-auto mb-6">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8"/>
              <motion.circle
                cx="50" cy="50" r="45" fill="none"
                stroke={percent >= 80 ? '#D4AC0D' : percent >= 60 ? '#2ECC71' : '#E74C3C'}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 45}`}
                strokeDashoffset={`${2 * Math.PI * 45 * (1 - percent / 100)}`}
                transform="rotate(-90 50 50)"
                initial={{ strokeDashoffset: 2 * Math.PI * 45 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 45 * (1 - percent / 100) }}
                transition={{ duration: 1.5, delay: 0.5 }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold" style={{ fontFamily: 'Space Grotesk' }}>{percent}%</span>
            </div>
          </div>

          {/* Points gained */}
          <motion.div
            className="flex items-center justify-center gap-2 mb-6 p-3 rounded-xl"
            style={{ background: 'rgba(212,172,13,0.1)', border: '1px solid rgba(212,172,13,0.2)' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <Zap size={16} color="#D4AC0D" />
            <span className="text-[#D4AC0D] font-bold" style={{ fontFamily: 'Space Grotesk' }}>
              +{score * 10} puntos ganados
            </span>
          </motion.div>

          {/* Badge unlocked */}
          {percent >= 80 && (
            <motion.div
              className="text-center p-4 rounded-xl mb-6"
              style={{ background: 'rgba(192,57,43,0.1)', border: '1px solid rgba(192,57,43,0.2)' }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, type: 'spring' }}
            >
              <p className="text-xs text-white/50 mb-1">🏅 Nueva insignia desbloqueada</p>
              <p className="text-white font-bold" style={{ fontFamily: 'Space Grotesk' }}>⭐ Maestro Cultural</p>
            </motion.div>
          )}

          <div className="flex gap-3 justify-center">
            <motion.button
              className="btn-primary"
              onClick={() => { setFinished(false); setCurrentQ(0); setSelected(null); setShowResult(false); setAnswers([]) }}
              whileHover={{ scale: 1.05 }}
            >
              🔄 Reintentar
            </motion.button>
            <motion.button
              className="btn-outline"
              onClick={() => navigate('/feed')}
              whileHover={{ scale: 1.05 }}
            >
              🏠 Volver al Feed
            </motion.button>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen mesh-bg flex items-center justify-center p-4 pt-20">
      {/* Correct answer particles */}
      {particles.map(p => (
        <motion.div
          key={p.id}
          className="fixed w-2 h-2 rounded-full pointer-events-none z-50"
          style={{ background: p.color, left: `${p.x}%`, top: '40%' }}
          animate={{ y: [-20, -80], x: [(Math.random()-0.5)*100], opacity: [1, 0], scale: [1, 0] }}
          transition={{ duration: 0.8 }}
        />
      ))}

      <div className="w-full max-w-xl">
        {/* Header */}
        <motion.div className="mb-6 text-center" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="badge badge-mitos mb-3 inline-block">🧩 Quiz Cultural</span>
          <h1 className="text-2xl font-bold" style={{ fontFamily: 'Space Grotesk' }}>{quiz.titulo}</h1>
        </motion.div>

        {/* Progress */}
        <div className="mb-6">
          <div className="flex justify-between text-xs text-white/40 mb-2">
            <span>Pregunta {currentQ + 1} de {totalQ}</span>
            <span>{answers.filter(a => a.correct).length} correctas ✓</span>
          </div>
          <div className="progress-bar">
            <motion.div
              className="progress-fill"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQ}
            className="glass-card p-6 mb-4"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.35 }}
          >
            <h2 className="text-lg font-bold text-white mb-6" style={{ fontFamily: 'Space Grotesk' }}>
              {question.pregunta}
            </h2>

            <div className="space-y-3">
              {question.opciones.map((opcion, idx) => {
                let cls = 'quiz-option'
                if (showResult && idx === question.correcta) cls += ' correct'
                else if (showResult && idx === selected && idx !== question.correcta) cls += ' wrong'
                else if (!showResult && idx === selected) cls += ' selected'

                return (
                  <motion.button
                    key={idx}
                    className={`${cls} w-full text-left flex items-center gap-3`}
                    onClick={() => selectAnswer(idx)}
                    whileHover={selected === null ? { scale: 1.01, x: 4 } : {}}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    {opcion}
                    {showResult && idx === question.correcta && (
                      <CheckCircle size={16} className="ml-auto text-green-400 flex-shrink-0" />
                    )}
                    {showResult && idx === selected && idx !== question.correcta && (
                      <XCircle size={16} className="ml-auto text-red-400 flex-shrink-0" />
                    )}
                  </motion.button>
                )
              })}
            </div>

            {/* Explanation */}
            <AnimatePresence>
              {showResult && (
                <motion.div
                  className="mt-4 p-3 rounded-xl text-sm"
                  style={{ background: 'rgba(26,58,92,0.3)', border: '1px solid rgba(26,58,92,0.4)' }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <p className="text-[#5DADE2] font-medium mb-1">💡 Explicación</p>
                  <p className="text-white/60">{question.explicacion}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>

        {/* Next button */}
        {showResult && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-end"
          >
            <motion.button
              className="btn-primary flex items-center gap-2"
              onClick={nextQuestion}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {currentQ + 1 >= totalQ ? '🏆 Ver Resultados' : 'Siguiente'}
              <ArrowRight size={16} />
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  )
}
