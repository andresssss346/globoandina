import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

// Chacana (Andean cross) SVG component
const ChakanaIcon = ({ size = 80, color = '#D4AC0D' }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    {/* Outer square */}
    <rect x="30" y="10" width="40" height="20" fill={color} opacity="0.9"/>
    <rect x="30" y="70" width="40" height="20" fill={color} opacity="0.9"/>
    <rect x="10" y="30" width="20" height="40" fill={color} opacity="0.9"/>
    <rect x="70" y="30" width="20" height="40" fill={color} opacity="0.9"/>
    <rect x="30" y="30" width="40" height="40" fill={color}/>
    {/* Inner hole */}
    <rect x="38" y="38" width="24" height="24" fill="#0D0D0D"/>
    {/* Center dot */}
    <circle cx="50" cy="50" r="5" fill={color}/>
  </svg>
)

const phrases = [
  'Conectando con tus raíces...',
  'Cargando la sabiduría andina...',
  'Despertando el espíritu cultural...',
  'Preparando tu experiencia...',
]

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [phraseIndex, setPhraseIndex] = useState(0)

  useEffect(() => {
    const phraseInterval = setInterval(() => {
      setPhraseIndex(i => (i + 1) % phrases.length)
    }, 700)

    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          clearInterval(phraseInterval)
          setTimeout(onComplete, 300)
          return 100
        }
        return prev + 2
      })
    }, 50)

    return () => {
      clearInterval(progressInterval)
      clearInterval(phraseInterval)
    }
  }, [onComplete])

  return (
    <motion.div
      className="loading-screen"
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
    >
      {/* Mesh background */}
      <div className="absolute inset-0 mesh-bg" />

      {/* Floating particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full"
          style={{
            background: i % 3 === 0 ? '#C0392B' : i % 3 === 1 ? '#D4AC0D' : '#1A3A5C',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0, 1, 0],
            scale: [0, 2, 0],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}

      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center gap-4"
        >
          {/* Animated Chakana */}
          <motion.div
            animate={{ rotate: [0, 90, 180, 270, 360] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          >
            <ChakanaIcon size={80} color="#D4AC0D" />
          </motion.div>

          {/* Brand */}
          <div className="text-center">
            <motion.h1
              className="text-5xl font-bold"
              style={{ fontFamily: 'Space Grotesk' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <span className="gradient-text-red">Glob</span>
              <span className="gradient-text-gold">Andina</span>
            </motion.h1>
            <motion.p
              className="text-sm tracking-[0.3em] uppercase mt-1"
              style={{ color: 'rgba(245,240,232,0.5)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              IE San Mateo · Cultura Viva
            </motion.p>
          </div>
        </motion.div>

        {/* Progress */}
        <motion.div
          className="flex flex-col items-center gap-3 w-64"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <div className="progress-bar w-full">
            <motion.div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <AnimatePresence mode="wait">
            <motion.p
              key={phraseIndex}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.3 }}
              className="text-xs text-center"
              style={{ color: 'rgba(245,240,232,0.5)', fontFamily: 'Inter' }}
            >
              {phrases[phraseIndex]}
            </motion.p>
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Bottom decoration */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-8 opacity-20">
        {['🌽', '🌄', '🪆', '🔥', '⛰️'].map((emoji, i) => (
          <motion.span
            key={i}
            className="text-2xl"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
          >
            {emoji}
          </motion.span>
        ))}
      </div>
    </motion.div>
  )
}
