import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Volume2, VolumeX } from 'lucide-react'

// Generates a simple andean-like melody using Web Audio API
function createAndeanAmbience(ctx) {
  const notes = [220, 246.94, 261.63, 293.66, 329.63, 349.23, 392.00]

  function playNote(freq, startTime, duration) {
    const osc = ctx.createOscillator()
    const gainNode = ctx.createGain()
    osc.connect(gainNode)
    gainNode.connect(ctx.destination)

    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, startTime)
    osc.frequency.exponentialRampToValueAtTime(freq * 0.99, startTime + duration)

    gainNode.gain.setValueAtTime(0, startTime)
    gainNode.gain.linearRampToValueAtTime(0.04, startTime + 0.1)
    gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + duration)

    osc.start(startTime)
    osc.stop(startTime + duration)
  }

  function scheduleMelody(startTime) {
    const melody = [0, 2, 4, 5, 4, 2, 0, 1, 3, 5, 4, 2]
    melody.forEach((noteIndex, i) => {
      const freq = notes[noteIndex]
      playNote(freq, startTime + i * 0.6, 0.7)
      // Harmony
      playNote(freq * 1.5, startTime + i * 0.6 + 0.05, 0.5)
    })
    return startTime + melody.length * 0.6 + 1
  }

  let time = ctx.currentTime
  const loops = []
  function loop() {
    time = scheduleMelody(time + 0.2)
    const timeout = setTimeout(loop, (time - ctx.currentTime - 1.5) * 1000)
    loops.push(timeout)
  }
  loop()
  return () => loops.forEach(clearTimeout)
}

export default function SoundToggle() {
  const [isPlaying, setIsPlaying] = useState(false)
  const ctxRef = useRef(null)
  const cleanupRef = useRef(null)

  const toggle = () => {
    if (isPlaying) {
      if (cleanupRef.current) cleanupRef.current()
      if (ctxRef.current) {
        ctxRef.current.close()
        ctxRef.current = null
      }
      setIsPlaying(false)
    } else {
      const ctx = new (window.AudioContext || window.webkitAudioContext)()
      ctxRef.current = ctx
      cleanupRef.current = createAndeanAmbience(ctx)
      setIsPlaying(true)
    }
  }

  useEffect(() => {
    return () => {
      if (cleanupRef.current) cleanupRef.current()
      if (ctxRef.current) ctxRef.current.close()
    }
  }, [])

  return (
    <motion.button
      className="sound-toggle"
      style={{ bottom: '80px' }}
      onClick={toggle}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      title={isPlaying ? 'Silenciar música andina' : 'Activar música andina'}
      animate={isPlaying ? {
        boxShadow: ['0 0 10px rgba(212,172,13,0.3)', '0 0 25px rgba(212,172,13,0.7)', '0 0 10px rgba(212,172,13,0.3)'],
      } : {}}
      transition={{ duration: 2, repeat: Infinity }}
    >
      <AnimatePresence mode="wait">
        {isPlaying ? (
          <motion.div key="on"
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 90 }}
          >
            <Volume2 size={18} color="#D4AC0D" />
          </motion.div>
        ) : (
          <motion.div key="off"
            initial={{ scale: 0, rotate: 90 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: -90 }}
          >
            <VolumeX size={18} color="rgba(245,240,232,0.5)" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sound wave animation */}
      {isPlaying && (
        <div className="absolute -inset-2 rounded-full pointer-events-none">
          {[1, 2, 3].map(i => (
            <motion.div
              key={i}
              className="absolute inset-0 rounded-full border border-[#D4AC0D]/30"
              animate={{ scale: 1 + i * 0.3, opacity: [0.5, 0] }}
              transition={{ duration: 1.5, delay: i * 0.3, repeat: Infinity }}
            />
          ))}
        </div>
      )}
    </motion.button>
  )
}
