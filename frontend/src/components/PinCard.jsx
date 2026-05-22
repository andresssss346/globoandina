import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bookmark, Share2, Eye } from 'lucide-react'
import api from '../utils/api'

const REACTIONS = [
  { key: 'nutre', emoji: '🌽', label: 'Me nutre' },
  { key: 'inspira', emoji: '🌄', label: 'Me inspira' },
  { key: 'identifica', emoji: '🪆', label: 'Me identifica' },
  { key: 'emociona', emoji: '🔥', label: 'Me emociona' },
]

const CATEGORY_COLORS = {
  moda: { bg: 'badge-moda', text: 'Moda Andina' },
  saberes: { bg: 'badge-saberes', text: 'Saberes' },
  gastronomia: { bg: 'badge-gastronomia', text: 'Gastronomía' },
  tradiciones: { bg: 'badge-tradiciones', text: 'Tradiciones' },
  mitos: { bg: 'badge-mitos', text: 'Mitos' },
}

export default function PinCard({ pin, onClick }) {
  const cardRef = useRef(null)
  const [hovered, setHovered] = useState(false)
  const [rotateX, setRotateX] = useState(0)
  const [rotateY, setRotateY] = useState(0)
  const [saved, setSaved] = useState(false)
  const [reactionCounts, setReactionCounts] = useState(pin.reactions || {})
  const [activeReaction, setActiveReaction] = useState(null)
  const [showReactions, setShowReactions] = useState(false)

  // 3D tilt effect
  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const { left, top, width, height } = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - left) / width
    const y = (e.clientY - top) / height
    setRotateX((0.5 - y) * 15)
    setRotateY((x - 0.5) * 15)
  }

  const handleMouseLeave = () => {
    setHovered(false)
    setRotateX(0)
    setRotateY(0)
    setShowReactions(false)
  }

  const handleReaction = async (e, reactionKey) => {
    e.stopPropagation()
    try {
      setActiveReaction(reactionKey)
      setReactionCounts(prev => ({
        ...prev,
        [reactionKey]: (prev[reactionKey] || 0) + 1,
      }))
      await api.post(`/pins/${pin._id}/react`, { reaction: reactionKey })
    } catch {
      // revert
      setReactionCounts(prev => ({
        ...prev,
        [reactionKey]: Math.max((prev[reactionKey] || 1) - 1, 0),
      }))
    }
  }

  const handleSave = async (e) => {
    e.stopPropagation()
    setSaved(prev => !prev)
    try {
      await api.post(`/pins/${pin._id}/save`)
    } catch {
      setSaved(prev => !prev)
    }
  }

  const cat = CATEGORY_COLORS[pin.categoria] || CATEGORY_COLORS.saberes
  const totalReactions = Object.values(reactionCounts).reduce((a, b) => a + b, 0)

  return (
    <motion.div
      ref={cardRef}
      className="pin-card"
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transformStyle: 'preserve-3d',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={() => onClick(pin)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ borderRadius: 16 }}>
        <img
          src={pin.imagen || `https://picsum.photos/seed/${pin._id}/400/600`}
          alt={pin.titulo}
          className="pin-img w-full"
          loading="lazy"
          style={{ borderRadius: 16 }}
        />

        {/* Gradient overlay on hover */}
        <div className="pin-overlay" style={{ borderRadius: 16 }}>
          {/* Category badge */}
          <div className="absolute top-3 left-3">
            <span className={`badge ${cat.bg}`}>{cat.text}</span>
          </div>

          {/* Save button */}
          <motion.button
            className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: 'rgba(13,13,13,0.7)', border: '1px solid rgba(255,255,255,0.15)' }}
            onClick={handleSave}
            whileTap={{ scale: 0.85 }}
          >
            <Bookmark size={14} fill={saved ? '#D4AC0D' : 'none'} color={saved ? '#D4AC0D' : 'white'} />
          </motion.button>

          {/* Bottom actions */}
          <div className="z-10 relative">
            <h3 className="font-bold text-sm mb-2 text-white line-clamp-2" style={{ fontFamily: 'Space Grotesk' }}>
              {pin.titulo}
            </h3>

            <div className="flex items-center justify-between">
              {/* Reactions toggle */}
              <div className="relative">
                <motion.button
                  className="reaction-btn"
                  onClick={(e) => { e.stopPropagation(); setShowReactions(p => !p) }}
                  whileTap={{ scale: 0.9 }}
                >
                  <span>{totalReactions > 0 ? `${totalReactions} ✨` : '+ Reaccionar'}</span>
                </motion.button>

                <AnimatePresence>
                  {showReactions && (
                    <motion.div
                      className="absolute bottom-9 left-0 flex gap-1 p-2 rounded-2xl"
                      style={{ background: 'rgba(13,13,13,0.95)', border: '1px solid rgba(255,255,255,0.1)', zIndex: 20 }}
                      initial={{ opacity: 0, y: 10, scale: 0.8 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.8 }}
                      transition={{ type: 'spring', stiffness: 400 }}
                    >
                      {REACTIONS.map(({ key, emoji, label }) => (
                        <motion.button
                          key={key}
                          className={`flex flex-col items-center gap-0.5 p-1.5 rounded-xl cursor-pointer transition-all min-w-10 ${
                            activeReaction === key ? 'bg-[#D4AC0D]/20' : 'hover:bg-white/08'
                          }`}
                          onClick={(e) => handleReaction(e, key)}
                          whileHover={{ scale: 1.2 }}
                          whileTap={{ scale: 0.85 }}
                          title={label}
                        >
                          <span className="text-xl">{emoji}</span>
                          <span className="text-[9px] text-white/50">{reactionCounts[key] || 0}</span>
                        </motion.button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="flex items-center gap-1 text-white/50">
                <Eye size={12} />
                <span className="text-[10px]">{pin.views || 0}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Shimmer shine on hover */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                borderRadius: 16,
                background: `linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 60%)`,
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
