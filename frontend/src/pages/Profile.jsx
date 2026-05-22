import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { Edit3, Award, Star, Zap, Activity, TrendingUp, BookOpen, Heart } from 'lucide-react'
import api from '../utils/api'

const LEVELS = [
  { name: 'Novato', min: 0, max: 100, class: 'level-novato', emoji: '🌱' },
  { name: 'Explorador', min: 100, max: 300, class: 'level-explorador', emoji: '🌿' },
  { name: 'Guardián Andino', min: 300, max: 700, class: 'level-guardian', emoji: '🏔️' },
  { name: 'Maestro Cultural', min: 700, max: Infinity, class: 'level-maestro', emoji: '⭐' },
]

const DEMO_BADGES = [
  { id: 1, emoji: '🌽', name: 'Gastronomo', desc: 'Completaste 5 quizzes de gastronomía', unlocked: true },
  { id: 2, emoji: '🏔️', name: 'Explorador Andino', desc: '50 pines visitados', unlocked: true },
  { id: 3, emoji: '🌄', name: 'Amanecer Cultural', desc: 'Primera semana activo', unlocked: true },
  { id: 4, emoji: '🪆', name: 'Identidad', desc: 'Completa tu perfil', unlocked: false },
  { id: 5, emoji: '🔥', name: 'En Llamas', desc: '10 reacciones dadas', unlocked: false },
  { id: 6, emoji: '⭐', name: 'Maestro', desc: '1000 puntos acumulados', unlocked: false },
]

const DEMO_ACTIVITY = [
  { id: 1, tipo: 'quiz', desc: 'Completó el quiz "Gastronomía Andina"', puntos: 50, time: 'hace 1h', emoji: '🧩' },
  { id: 2, tipo: 'pin', desc: 'Guardó el pin "El Inti Raymi"', time: 'hace 2h', emoji: '📌' },
  { id: 3, tipo: 'reaccion', desc: 'Reaccionó 🌽 al pin "Chicha de Jora"', time: 'hace 3h', emoji: '🌽' },
  { id: 4, tipo: 'badge', desc: 'Desbloqueó insignia "Explorador Andino"', time: 'hace 1d', emoji: '🏅' },
  { id: 5, tipo: 'quiz', desc: 'Quiz "La Chacana" — 4/5 correctas', puntos: 40, time: 'hace 2d', emoji: '🎯' },
]

function AnimatedNumber({ value, duration = 1.5 }) {
  const [display, setDisplay] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const step = value / (duration * 60)
    const timer = setInterval(() => {
      start += step
      if (start >= value) { setDisplay(value); clearInterval(timer) }
      else setDisplay(Math.floor(start))
    }, 1000 / 60)
    return () => clearInterval(timer)
  }, [inView, value, duration])

  return <span ref={ref}>{display.toLocaleString()}</span>
}

export default function Profile() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('actividad')
  const [nameGame, setNameGame] = useState(null)
  const [showNameGame, setShowNameGame] = useState(false)

  const points = user?.puntos || 420
  const level = LEVELS.find(l => points >= l.min && points < l.max) || LEVELS[0]
  const nextLevel = LEVELS[LEVELS.indexOf(level) + 1]
  const progress = nextLevel ? ((points - level.min) / (nextLevel.min - level.min)) * 100 : 100

  const generateAndeanName = () => {
    const prefixes = ['Inti', 'Mama', 'Kusi', 'Wari', 'Pacha', 'Qori', 'Yawar', 'Rumi']
    const suffixes = ['Ccori', 'Huari', 'Inti', 'Killa', 'Qori', 'Wayra', 'Yaku', 'Sumaq']
    const name = `${prefixes[Math.floor(Math.random() * prefixes.length)]} ${suffixes[Math.floor(Math.random() * suffixes.length)]}`
    setNameGame(name)
    setShowNameGame(true)
  }

  return (
    <div className="min-h-screen pb-24 pt-16 md:pt-0" style={{ background: '#0D0D0D' }}>
      {/* Cover Photo with Parallax */}
      <div className="relative h-52 md:h-72 overflow-hidden">
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, #1A3A5C 0%, #C0392B 50%, #D4AC0D 100%)',
          }}
          whileInView={{ scale: 1.05 }}
          transition={{ duration: 0.8 }}
        >
          {/* Pattern overlay */}
          <div className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `repeating-linear-gradient(45deg, #D4AC0D 0, #D4AC0D 1px, transparent 0, transparent 60%)`,
              backgroundSize: '30px 30px',
            }}
          />
          {/* Floating emojis */}
          {['🏔️', '🌽', '⭐', '🌄', '🪆'].map((e, i) => (
            <motion.span
              key={i}
              className="absolute text-2xl"
              style={{ left: `${15 + i * 18}%`, top: `${20 + (i % 2) * 30}%` }}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.4 }}
            >
              {e}
            </motion.span>
          ))}
        </motion.div>
      </div>

      {/* Profile Header */}
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-start md:items-end gap-4 -mt-16 md:-mt-20 mb-6 relative z-10">
          {/* Avatar */}
          <motion.div
            className="relative"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-28 h-28 md:w-36 md:h-36 rounded-full avatar-animated overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #C0392B, #D4AC0D)' }}>
              {user?.avatar ? (
                <img src={user.avatar} alt={user?.nombre} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-4xl font-bold text-white">
                  {user?.nombre?.charAt(0) || '🏔️'}
                </div>
              )}
            </div>
            {/* Level indicator */}
            <div className={`absolute -bottom-1 -right-1 w-8 h-8 rounded-full flex items-center justify-center text-base ${level.class}`}
              style={{ background: '#0D0D0D', border: '2px solid currentColor' }}>
              {level.emoji}
            </div>
          </motion.div>

          {/* Name & info */}
          <div className="flex-1">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl md:text-3xl font-bold text-white" style={{ fontFamily: 'Space Grotesk' }}>
                {user?.nombre || 'Estudiante Andino'}
              </h1>
              <span className={`level-badge ${level.class}`}>{level.emoji} {level.name}</span>
            </div>
            <p className="text-white/50 text-sm mt-0.5">Grado {user?.grado || '10°'} · IE San Mateo</p>

            {/* Level progress */}
            <div className="mt-3 max-w-xs">
              <div className="flex justify-between mb-1">
                <span className="text-xs text-white/40">{level.name}</span>
                {nextLevel && <span className="text-xs text-white/40">{nextLevel.name}</span>}
              </div>
              <div className="progress-bar">
                <motion.div
                  className="progress-fill"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 1.5, delay: 0.5 }}
                />
              </div>
              <p className="text-xs text-white/30 mt-1">{points} / {nextLevel?.min || '∞'} puntos</p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-2 mt-4 md:mt-0">
            <motion.button
              className="btn-outline flex items-center gap-2 text-sm"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Edit3 size={14} /> Editar
            </motion.button>
            <motion.button
              className="btn-gold flex items-center gap-2 text-sm"
              onClick={generateAndeanName}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              title="Easter egg: tu nombre andino"
            >
              🎲 Nombre Andino
            </motion.button>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Puntos', value: points, icon: Star, color: '#D4AC0D' },
            { label: 'Pins Guardados', value: user?.savedPins?.length || 12, icon: BookOpen, color: '#5DADE2' },
            { label: 'Quizzes', value: user?.quizzes || 8, icon: Zap, color: '#E74C3C' },
            { label: 'Insignias', value: DEMO_BADGES.filter(b => b.unlocked).length, icon: Award, color: '#A569BD' },
          ].map(({ label, value, icon: Icon, color }) => (
            <motion.div
              key={label}
              className="stat-card"
              whileHover={{ scale: 1.03 }}
            >
              <Icon size={20} style={{ color, margin: '0 auto 8px' }} />
              <p className="text-2xl font-bold" style={{ fontFamily: 'Space Grotesk', color }}>
                <AnimatedNumber value={value} />
              </p>
              <p className="text-xs text-white/40 mt-1">{label}</p>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 rounded-xl mb-6" style={{ background: 'rgba(255,255,255,0.04)' }}>
          {[
            { key: 'actividad', label: '⚡ Actividad' },
            { key: 'badges', label: '🏅 Insignias' },
          ].map(t => (
            <button
              key={t.key}
              className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
                activeTab === t.key ? 'bg-[#C0392B]/20 text-[#E74C3C]' : 'text-white/50 hover:text-white/70'
              }`}
              style={{ fontFamily: 'Space Grotesk' }}
              onClick={() => setActiveTab(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'actividad' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-2"
          >
            {DEMO_ACTIVITY.map((item, i) => (
              <motion.div
                key={item.id}
                className="activity-item"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="activity-dot" />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{item.emoji}</span>
                    <p className="text-sm text-white/80" style={{ fontFamily: 'Inter' }}>{item.desc}</p>
                    {item.puntos && (
                      <span className="text-xs text-[#D4AC0D] font-bold ml-auto">+{item.puntos}pts</span>
                    )}
                  </div>
                  <p className="text-xs text-white/30 mt-0.5 ml-7">{item.time}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {activeTab === 'badges' && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {DEMO_BADGES.map((badge, i) => (
              <motion.div
                key={badge.id}
                className={`glass-card p-4 text-center ${!badge.unlocked ? 'opacity-40' : ''}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: badge.unlocked ? 1 : 0.4, scale: 1 }}
                transition={{ delay: i * 0.08 }}
                whileHover={badge.unlocked ? { scale: 1.05, y: -4 } : {}}
              >
                <div className={`text-4xl mb-2 ${badge.unlocked ? '' : 'grayscale'}`}>{badge.emoji}</div>
                <p className="text-sm font-bold text-white" style={{ fontFamily: 'Space Grotesk' }}>{badge.name}</p>
                <p className="text-xs text-white/40 mt-1">{badge.desc}</p>
                {badge.unlocked && (
                  <div className="mt-2 text-xs text-[#D4AC0D] font-medium">✓ Desbloqueada</div>
                )}
                {!badge.unlocked && (
                  <div className="mt-2 text-xs text-white/30">🔒 Bloqueada</div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Andean Name Easter Egg Modal */}
      {showNameGame && (
        <motion.div
          className="fixed inset-0 flex items-center justify-center z-50"
          style={{ background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(10px)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setShowNameGame(false)}
        >
          <motion.div
            className="glass-card p-8 text-center max-w-sm mx-4"
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 300 }}
            onClick={e => e.stopPropagation()}
          >
            <div className="text-6xl mb-4">🪆</div>
            <p className="text-white/60 text-sm mb-2">Tu nombre andino es...</p>
            <h2 className="text-3xl font-bold gradient-text-gold mb-1" style={{ fontFamily: 'Space Grotesk' }}>
              {nameGame}
            </h2>
            <p className="text-white/40 text-xs mb-6">Basado en tu energía cultural ✨</p>
            <div className="flex gap-2 justify-center">
              <button className="btn-gold text-sm" onClick={generateAndeanName}>🎲 Otro nombre</button>
              <button className="btn-outline text-sm" onClick={() => setShowNameGame(false)}>Cerrar</button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}
