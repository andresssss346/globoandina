import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, ThumbsUp, Reply, Plus, Search, Users } from 'lucide-react'

const CATEGORIES = [
  { key: 'moda', label: '👗 Moda Andina', color: '#E74C3C' },
  { key: 'gastronomia', label: '🌽 Gastronomía', color: '#F1C40F' },
  { key: 'tradiciones', label: '🎭 Tradiciones', color: '#2ECC71' },
  { key: 'saberes', label: '📚 Saberes', color: '#5DADE2' },
  { key: 'mitos', label: '🌌 Mitos', color: '#A569BD' },
]

const REACTIONS_EMOJIS = ['🌽', '🌄', '🪆', '🔥', '👏', '💡']

const DEMO_THREADS = [
  {
    id: 1,
    categoria: 'gastronomia',
    titulo: '¿Cuál es tu plato andino favorito?',
    autor: { nombre: 'María Q.', grado: '11°' },
    contenido: 'Me encanta el cuy con papas nativas. ¿Y ustedes? Cuéntenme qué platos andinos les gustan más y por qué los consideran parte de nuestra identidad.',
    respuestas: 12,
    likes: 34,
    reactions: { '🌽': 8, '🔥': 5 },
    tiempo: 'hace 2h',
    trending: true,
  },
  {
    id: 2,
    categoria: 'mitos',
    titulo: 'El mito del Amaru — ¿Leyenda o realidad?',
    autor: { nombre: 'Carlos M.', grado: '10°' },
    contenido: 'El Amaru es una serpiente mítica en la tradición andina. Algunos dicen que tiene poderes sobre el agua. ¿Alguien conoce más sobre este mito?',
    respuestas: 8,
    likes: 22,
    reactions: { '🌌': 11, '💡': 4 },
    tiempo: 'hace 4h',
    trending: false,
  },
  {
    id: 3,
    categoria: 'moda',
    titulo: 'Diseño moderno con estética andina — inspiraciones',
    autor: { nombre: 'Lucía A.', grado: '11°' },
    contenido: 'Estoy diseñando ropa que fusione patrones andinos con moda contemporánea. ¿Han visto diseñadores que hagan esto? Quiero referencias.',
    respuestas: 15,
    likes: 45,
    reactions: { '🌽': 3, '🌄': 12, '🪆': 8 },
    tiempo: 'hace 6h',
    trending: true,
  },
  {
    id: 4,
    categoria: 'saberes',
    titulo: 'La quinua: el superalimento que el mundo descubrió tarde',
    autor: { nombre: 'Diego P.', grado: '10°' },
    contenido: 'Los incas ya cultivaban quinua hace 5000 años. Ahora el mundo la lleva a sus supermercados. ¿Conocen otros saberes ancestrales injustamente ignorados?',
    respuestas: 21,
    likes: 67,
    reactions: { '💡': 19, '🌽': 14 },
    tiempo: 'hace 1d',
    trending: true,
  },
  {
    id: 5,
    categoria: 'tradiciones',
    titulo: 'Carnaval vs Inti Raymi — ¿Cuál celebración prefieren?',
    autor: { nombre: 'Ana R.', grado: '11°' },
    contenido: 'Ambas son festividades únicas de nuestra región. El Carnaval de Cajamarca y el Inti Raymi tienen diferentes raíces. ¿Con cuál se identifican más?',
    respuestas: 18,
    likes: 39,
    reactions: { '🔥': 22, '🌄': 9 },
    tiempo: 'hace 2d',
    trending: false,
  },
]

export default function Community() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [search, setSearch] = useState('')
  const [threads, setThreads] = useState(DEMO_THREADS)
  const [selectedThread, setSelectedThread] = useState(null)
  const [newPost, setNewPost] = useState(false)
  const [form, setForm] = useState({ titulo: '', contenido: '', categoria: 'gastronomia' })

  const filtered = threads.filter(t => {
    const matchCat = activeCategory === 'all' || t.categoria === activeCategory
    const matchSearch = t.titulo.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  const handleReaction = (threadId, emoji) => {
    setThreads(prev => prev.map(t => {
      if (t.id !== threadId) return t
      return {
        ...t,
        reactions: { ...t.reactions, [emoji]: (t.reactions[emoji] || 0) + 1 }
      }
    }))
  }

  const handleLike = (threadId) => {
    setThreads(prev => prev.map(t => t.id === threadId ? { ...t, likes: t.likes + 1 } : t))
  }

  return (
    <div className="min-h-screen mesh-bg pt-20 md:pt-24 pb-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div className="mb-6" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-3xl font-bold" style={{ fontFamily: 'Space Grotesk' }}>
                <span className="gradient-text-gold">Comunidad</span> Andina
              </h1>
              <p className="text-white/40 text-sm mt-1">Conecta, debate y comparte cultura</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 text-xs text-[#2ECC71]">
                <div className="w-2 h-2 rounded-full bg-[#2ECC71] animate-pulse" />
                <span>23 activos</span>
              </div>
              <motion.button
                className="btn-primary flex items-center gap-2 text-sm"
                onClick={() => setNewPost(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Plus size={14} />
                Nuevo hilo
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Search */}
        <div className="relative mb-4">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
          <input
            type="text"
            placeholder="Buscar en la comunidad..."
            className="input-andean pl-10"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        {/* Category pills */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2 custom-scroll">
          <button
            className={`category-pill flex-shrink-0 ${activeCategory === 'all' ? 'active' : ''}`}
            onClick={() => setActiveCategory('all')}
          >
            ✨ Todos
          </button>
          {CATEGORIES.map(cat => (
            <button
              key={cat.key}
              className={`category-pill flex-shrink-0 ${activeCategory === cat.key ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.key)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Threads */}
        <div className="space-y-4">
          {filtered.map((thread, i) => (
            <motion.div
              key={thread.id}
              className="forum-card cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              onClick={() => setSelectedThread(thread)}
              whileHover={{ x: 4 }}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2 flex-wrap">
                  {thread.trending && (
                    <span className="text-[10px] bg-[#C0392B]/20 text-[#E74C3C] border border-[#C0392B]/30 px-2 py-0.5 rounded-full uppercase tracking-widest font-bold">
                      🔥 Trending
                    </span>
                  )}
                  <span className={`badge ${
                    thread.categoria === 'gastronomia' ? 'badge-gastronomia' :
                    thread.categoria === 'moda' ? 'badge-moda' :
                    thread.categoria === 'tradiciones' ? 'badge-tradiciones' :
                    thread.categoria === 'mitos' ? 'badge-mitos' : 'badge-saberes'
                  }`}>
                    {CATEGORIES.find(c => c.key === thread.categoria)?.label || thread.categoria}
                  </span>
                </div>
                <span className="text-xs text-white/30 flex-shrink-0" style={{ fontFamily: 'Inter' }}>{thread.tiempo}</span>
              </div>

              <h3 className="text-base font-bold text-white mb-2" style={{ fontFamily: 'Space Grotesk' }}>
                {thread.titulo}
              </h3>
              <p className="text-sm text-white/50 mb-3 line-clamp-2" style={{ fontFamily: 'Inter' }}>
                {thread.contenido}
              </p>

              {/* Author */}
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#C0392B] to-[#D4AC0D] flex items-center justify-center text-xs font-bold">
                  {thread.autor.nombre.charAt(0)}
                </div>
                <span className="text-xs text-white/50">{thread.autor.nombre} · {thread.autor.grado}</span>
              </div>

              {/* Reactions & stats */}
              <div className="flex items-center gap-3 flex-wrap">
                {/* Emoji reactions */}
                <div className="flex gap-1 flex-wrap">
                  {Object.entries(thread.reactions).map(([emoji, count]) => (
                    <motion.button
                      key={emoji}
                      className="reaction-btn"
                      onClick={e => { e.stopPropagation(); handleReaction(thread.id, emoji) }}
                      whileTap={{ scale: 0.85 }}
                    >
                      {emoji} <span>{count}</span>
                    </motion.button>
                  ))}
                </div>

                <div className="flex items-center gap-3 ml-auto">
                  <motion.button
                    className="flex items-center gap-1 text-xs text-white/40 hover:text-[#D4AC0D] transition-colors"
                    onClick={e => { e.stopPropagation(); handleLike(thread.id) }}
                    whileTap={{ scale: 0.8 }}
                  >
                    <ThumbsUp size={12} /> {thread.likes}
                  </motion.button>
                  <div className="flex items-center gap-1 text-xs text-white/40">
                    <Reply size={12} /> {thread.respuestas}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <div className="text-5xl mb-3">💬</div>
            <p className="text-white/40">No hay hilos en esta categoría</p>
          </div>
        )}
      </div>

      {/* New Post Modal */}
      <AnimatePresence>
        {newPost && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setNewPost(false)}
          >
            <motion.div
              className="modal-content p-6 max-w-lg"
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={e => e.stopPropagation()}
            >
              <h3 className="text-xl font-bold mb-4" style={{ fontFamily: 'Space Grotesk' }}>
                ✍️ Crear nuevo hilo
              </h3>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Título del hilo..."
                  className="input-andean"
                  value={form.titulo}
                  onChange={e => setForm(p => ({ ...p, titulo: e.target.value }))}
                />
                <select
                  className="input-andean"
                  value={form.categoria}
                  onChange={e => setForm(p => ({ ...p, categoria: e.target.value }))}
                  style={{ background: 'rgba(255,255,255,0.05)', color: '#F5F0E8' }}
                >
                  {CATEGORIES.map(c => (
                    <option key={c.key} value={c.key} style={{ background: '#0D0D0D' }}>
                      {c.label}
                    </option>
                  ))}
                </select>
                <textarea
                  placeholder="Escribe tu mensaje aquí..."
                  className="input-andean resize-none"
                  rows={4}
                  value={form.contenido}
                  onChange={e => setForm(p => ({ ...p, contenido: e.target.value }))}
                />
                <div className="flex gap-2 justify-end">
                  <button className="btn-outline text-sm" onClick={() => setNewPost(false)}>Cancelar</button>
                  <motion.button
                    className="btn-primary text-sm"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      if (form.titulo && form.contenido) {
                        setThreads(prev => [{
                          id: Date.now(),
                          ...form,
                          autor: { nombre: 'Tú', grado: '10°' },
                          respuestas: 0, likes: 0, reactions: {},
                          tiempo: 'ahora', trending: false
                        }, ...prev])
                        setNewPost(false)
                        setForm({ titulo: '', contenido: '', categoria: 'gastronomia' })
                      }
                    }}
                  >
                    Publicar hilo
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
