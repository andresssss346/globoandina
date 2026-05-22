import { motion, AnimatePresence } from 'framer-motion'
import { X, Bookmark, Share2, User, Tag, BookOpen, Zap } from 'lucide-react'
import { useState } from 'react'

const CATEGORY_LABELS = {
  moda: { label: '👗 Moda Andina', badge: 'badge-moda' },
  saberes: { label: '📚 Saberes', badge: 'badge-saberes' },
  gastronomia: { label: '🌽 Gastronomía', badge: 'badge-gastronomia' },
  tradiciones: { label: '🎭 Tradiciones', badge: 'badge-tradiciones' },
  mitos: { label: '🌌 Mitos', badge: 'badge-mitos' },
}

const REACTIONS = [
  { key: 'nutre', emoji: '🌽', label: 'Me nutre' },
  { key: 'inspira', emoji: '🌄', label: 'Me inspira' },
  { key: 'identifica', emoji: '🪆', label: 'Me identifica' },
  { key: 'emociona', emoji: '🔥', label: 'Me emociona' },
]

export default function PinModal({ pin, onClose, onStartQuiz }) {
  const [activeTab, setActiveTab] = useState('info')
  const cat = CATEGORY_LABELS[pin.categoria] || CATEGORY_LABELS.saberes

  return (
    <AnimatePresence>
      <motion.div
        className="modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="modal-content"
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          onClick={e => e.stopPropagation()}
        >
          {/* Hero image */}
          <div className="relative h-64 overflow-hidden rounded-t-3xl">
            <img
              src={pin.imagen || `https://picsum.photos/seed/${pin._id}/800/400`}
              alt={pin.titulo}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0" style={{
              background: 'linear-gradient(to top, rgba(13,13,13,0.95) 0%, transparent 60%)'
            }} />

            {/* Close */}
            <motion.button
              className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full"
              style={{ background: 'rgba(13,13,13,0.7)', border: '1px solid rgba(255,255,255,0.1)' }}
              onClick={onClose}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <X size={16} />
            </motion.button>

            {/* Bottom of hero */}
            <div className="absolute bottom-4 left-6 right-6">
              <span className={`badge ${cat.badge} mb-2 inline-block`}>{cat.label}</span>
              <h2 className="text-2xl font-bold text-white" style={{ fontFamily: 'Space Grotesk' }}>
                {pin.titulo}
              </h2>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Tabs */}
            <div className="flex gap-2 mb-5">
              {['info', 'quiz', 'compartir'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all capitalize ${
                    activeTab === tab
                      ? 'bg-[#C0392B]/20 text-[#E74C3C] border border-[#C0392B]/40'
                      : 'text-white/50 hover:text-white/80'
                  }`}
                  style={{ fontFamily: 'Space Grotesk' }}
                >
                  {tab === 'quiz' ? '🧩 Quiz' : tab === 'info' ? '📖 Info' : '🔗 Compartir'}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {activeTab === 'info' && (
                <motion.div
                  key="info"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-4"
                >
                  <p className="text-white/70 text-sm leading-relaxed" style={{ fontFamily: 'Inter' }}>
                    {pin.descripcion || 'Descubre la rica tradición cultural andina a través de este contenido. Una ventana a la identidad y el patrimonio de nuestros pueblos.'}
                  </p>

                  {/* Tags */}
                  {pin.etiquetas?.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {pin.etiquetas.map(tag => (
                        <span key={tag} className="flex items-center gap-1 px-2 py-1 rounded-full text-xs text-white/50"
                          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
                          <Tag size={10} /> {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Author */}
                  <div className="flex items-center gap-2 pt-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#C0392B] to-[#D4AC0D] flex items-center justify-center">
                      <User size={14} />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-white/80" style={{ fontFamily: 'Space Grotesk' }}>
                        {pin.autor?.nombre || 'Autor Andino'}
                      </p>
                      <p className="text-[10px] text-white/40">
                        {pin.autor?.grado || 'Estudiante'}
                      </p>
                    </div>
                  </div>

                  {/* Reactions */}
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-white/05">
                    {REACTIONS.map(({ key, emoji, label }) => (
                      <motion.button
                        key={key}
                        className="reaction-btn"
                        whileTap={{ scale: 0.9 }}
                        title={label}
                      >
                        <span>{emoji}</span>
                        <span className="text-xs">{pin.reactions?.[key] || 0}</span>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === 'quiz' && (
                <motion.div
                  key="quiz"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-center py-4"
                >
                  <div className="mb-4">
                    <div className="text-5xl mb-3">🧩</div>
                    <h3 className="text-lg font-bold mb-2" style={{ fontFamily: 'Space Grotesk' }}>
                      Quiz Cultural
                    </h3>
                    <p className="text-sm text-white/60 mb-4">
                      Pon a prueba tu conocimiento sobre este tema y gana puntos para tu nivel.
                    </p>
                    <div className="flex items-center justify-center gap-4 mb-6">
                      <div className="text-center glass-card p-3">
                        <p className="text-[#D4AC0D] font-bold text-xl">+50</p>
                        <p className="text-xs text-white/50">Puntos</p>
                      </div>
                      <div className="text-center glass-card p-3">
                        <p className="text-[#D4AC0D] font-bold text-xl">🏅</p>
                        <p className="text-xs text-white/50">Badge</p>
                      </div>
                      <div className="text-center glass-card p-3">
                        <p className="text-[#D4AC0D] font-bold text-xl">5</p>
                        <p className="text-xs text-white/50">Preguntas</p>
                      </div>
                    </div>
                  </div>
                  <motion.button
                    className="btn-primary flex items-center gap-2 mx-auto"
                    onClick={() => onStartQuiz(pin)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Zap size={16} />
                    Iniciar Quiz
                  </motion.button>
                </motion.div>
              )}

              {activeTab === 'compartir' && (
                <motion.div
                  key="compartir"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-center py-4 space-y-4"
                >
                  <p className="text-sm text-white/60">Comparte este contenido cultural</p>
                  <div className="flex justify-center gap-3">
                    {['📋 Copiar link', '📤 WhatsApp', '🐦 Twitter'].map(opt => (
                      <motion.button
                        key={opt}
                        className="btn-outline text-sm px-3 py-2"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                          navigator.clipboard?.writeText(window.location.href)
                        }}
                      >
                        {opt}
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
