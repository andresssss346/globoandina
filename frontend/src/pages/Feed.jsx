import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Masonry from 'react-masonry-css'
import PinCard from '../components/PinCard'
import PinModal from '../components/PinModal'
import { Search, Filter, Compass, Star, TrendingUp, RefreshCw } from 'lucide-react'
import api from '../utils/api'
import { useNavigate } from 'react-router-dom'

const CATEGORIES = [
  { key: 'all', label: '✨ Todos', color: '#F5F0E8' },
  { key: 'moda', label: '👗 Moda Andina', color: '#E74C3C' },
  { key: 'saberes', label: '📚 Saberes', color: '#5DADE2' },
  { key: 'gastronomia', label: '🌽 Gastronomía', color: '#F1C40F' },
  { key: 'tradiciones', label: '🎭 Tradiciones', color: '#2ECC71' },
  { key: 'mitos', label: '🌌 Mitos', color: '#A569BD' },
]

const BREAKPOINT_COLS = {
  default: 4,
  1280: 3,
  1024: 3,
  768: 2,
  640: 2,
  480: 1,
}

// Demo data for when backend isn't connected
const DEMO_PINS = [
  { _id: '1', titulo: 'Tejidos Andinos de Cajamarca', categoria: 'moda', imagen: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400', descripcion: 'Los tejidos andinos representan siglos de tradición.', etiquetas: ['tejido', 'artesanía'], reactions: { nutre: 12, inspira: 8 }, views: 234 },
  { _id: '2', titulo: 'El Cuy: Gastronomía Sagrada', categoria: 'gastronomia', imagen: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&h=600', descripcion: 'El cuy es uno de los platos más representativos de la cocina andina.', etiquetas: ['gastronomía', 'tradición'], reactions: { nutre: 24, emociona: 15 }, views: 567 },
  { _id: '3', titulo: 'La Chacana: Símbolo Andino', categoria: 'saberes', imagen: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=400&h=700', descripcion: 'La chacana o cruz andina representa la cosmovisión inca.', etiquetas: ['simbolo', 'cosmovisión'], reactions: { identifica: 31, inspira: 22 }, views: 891 },
  { _id: '4', titulo: 'Pachamama: Madre Tierra', categoria: 'mitos', imagen: 'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?w=400&h=500', descripcion: 'La Pachamama es la deidad más venerada en los Andes.', etiquetas: ['mitología', 'espiritualidad'], reactions: { inspira: 45, emociona: 30 }, views: 1203 },
  { _id: '5', titulo: 'Inti Raymi: Fiesta del Sol', categoria: 'tradiciones', imagen: 'https://images.unsplash.com/photo-1574270981993-4d129bdcd309?w=400&h=600', descripcion: 'El Inti Raymi es la celebración del dios sol.', etiquetas: ['festival', 'inca'], reactions: { emociona: 67, identifica: 43 }, views: 2341 },
  { _id: '6', titulo: 'Vestimenta Típica Andina', categoria: 'moda', imagen: 'https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=400&h=550', descripcion: 'La vestimenta andina es una expresión de identidad.', etiquetas: ['moda', 'identidad'], reactions: { identifica: 28, inspira: 19 }, views: 445 },
  { _id: '7', titulo: 'Chicha de Jora Ancestral', categoria: 'gastronomia', imagen: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400', descripcion: 'La chicha de jora es una bebida ceremonial.', etiquetas: ['bebida', 'ceremonia'], reactions: { nutre: 18, identifica: 25 }, views: 334 },
  { _id: '8', titulo: 'El Condor Pasa', categoria: 'mitos', imagen: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=400&h=650', descripcion: 'El cóndor es el ave sagrada de los Andes.', etiquetas: ['naturaleza', 'sagrado'], reactions: { inspira: 52, emociona: 38 }, views: 1567 },
  { _id: '9', titulo: 'Carnaval de Cajamarca', categoria: 'tradiciones', imagen: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=500', descripcion: 'El más grande carnaval del Perú.', etiquetas: ['carnaval', 'fiesta'], reactions: { emociona: 78, identifica: 56 }, views: 3421 },
  { _id: '10', titulo: 'Plantas Medicinales Andinas', categoria: 'saberes', imagen: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400&h=600', descripcion: 'La medicina andina tiene cientos de plantas curativas.', etiquetas: ['medicina', 'naturaleza'], reactions: { nutre: 39, inspira: 27 }, views: 789 },
  { _id: '11', titulo: 'Textiles de los Andes', categoria: 'moda', imagen: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400', descripcion: 'Los textiles andinos son obras de arte vivientes.', etiquetas: ['textil', 'arte'], reactions: { identifica: 44, inspira: 33 }, views: 678 },
  { _id: '12', titulo: 'La Coca: Hoja Sagrada', categoria: 'saberes', imagen: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=400&h=450', descripcion: 'La hoja de coca tiene profundo significado cultural.', etiquetas: ['sagrado', 'ritual'], reactions: { nutre: 21, identifica: 35 }, views: 923 },
]

export default function Feed() {
  const [pins, setPins] = useState(DEMO_PINS)
  const [activeCategory, setActiveCategory] = useState('all')
  const [search, setSearch] = useState('')
  const [selectedPin, setSelectedPin] = useState(null)
  const [explorerMode, setExplorerMode] = useState(false)
  const [loading, setLoading] = useState(false)
  const [pinOfDay] = useState(DEMO_PINS[4])
  const navigate = useNavigate()

  useEffect(() => {
    fetchPins()
  }, [activeCategory])

  const fetchPins = async () => {
    try {
      setLoading(true)
      const params = activeCategory !== 'all' ? `?categoria=${activeCategory}` : ''
      const { data } = await api.get(`/pins${params}`)
      if (data.length > 0) setPins(data)
    } catch {
      // Keep demo data
    } finally {
      setLoading(false)
    }
  }

  const filtered = pins.filter(p => {
    const matchCat = activeCategory === 'all' || p.categoria === activeCategory
    const matchSearch = p.titulo?.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  const handleStartQuiz = (pin) => {
    setSelectedPin(null)
    navigate(`/quiz/${pin._id}`)
  }

  const shufflePins = () => {
    setPins(prev => [...prev].sort(() => Math.random() - 0.5))
  }

  return (
    <div className="min-h-screen mesh-bg pt-24 pb-20 md:pb-8" style={{ paddingTop: '80px' }}>
      {/* ─── Pin del Día Hero ─── */}
      <div className="max-w-7xl mx-auto px-4 mb-8">
        <motion.div
          className="pin-day-banner relative overflow-hidden"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative z-10 flex items-center gap-6 p-6">
            <div className="flex-shrink-0">
              <img
                src={pinOfDay.imagen}
                alt={pinOfDay.titulo}
                className="w-20 h-20 md:w-28 md:h-28 object-cover rounded-2xl"
                style={{ border: '2px solid rgba(212,172,13,0.4)' }}
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] uppercase tracking-widest text-[#D4AC0D] font-bold" style={{ fontFamily: 'Space Grotesk' }}>
                  ⭐ Pin del Día
                </span>
              </div>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-1 truncate" style={{ fontFamily: 'Space Grotesk' }}>
                {pinOfDay.titulo}
              </h2>
              <p className="text-sm text-white/50 line-clamp-1">{pinOfDay.descripcion}</p>
              <div className="mt-3 flex gap-2">
                <motion.button
                  className="btn-gold text-xs px-4 py-2"
                  onClick={() => setSelectedPin(pinOfDay)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Ver Ahora
                </motion.button>
                <motion.button
                  className="btn-outline text-xs px-4 py-2"
                  onClick={() => navigate(`/quiz/${pinOfDay._id}`)}
                  whileHover={{ scale: 1.05 }}
                >
                  🧩 Quiz
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ─── Search & Filters ─── */}
      <div className="max-w-7xl mx-auto px-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
            <input
              type="text"
              placeholder="Buscar pines culturales..."
              className="input-andean pl-10"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          {/* Explorer + Shuffle */}
          <div className="flex gap-2">
            <motion.button
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                explorerMode ? 'bg-purple-500/20 text-purple-400 border border-purple-500/40' : 'glass text-white/50 hover:text-white/80'
              }`}
              style={{ fontFamily: 'Space Grotesk' }}
              onClick={() => { setExplorerMode(p => !p); shufflePins() }}
              whileTap={{ scale: 0.95 }}
            >
              <Compass size={14} />
              Modo Explorador
            </motion.button>
            <motion.button
              className="glass px-3 py-2 rounded-xl text-white/40 hover:text-white/70 transition-colors"
              onClick={shufflePins}
              whileTap={{ scale: 0.95, rotate: 180 }}
            >
              <RefreshCw size={14} />
            </motion.button>
          </div>
        </div>

        {/* Category pills */}
        <div className="flex gap-2 mt-4 overflow-x-auto pb-2 custom-scroll">
          {CATEGORIES.map(cat => (
            <motion.button
              key={cat.key}
              className={`category-pill flex-shrink-0 ${activeCategory === cat.key ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.key)}
              whileTap={{ scale: 0.95 }}
            >
              {cat.label}
            </motion.button>
          ))}
        </div>

        {/* Explorer mode badge */}
        <AnimatePresence>
          {explorerMode && (
            <motion.div
              className="flex items-center gap-2 mt-3"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <span className="explorer-badge">🧭 MODO EXPLORADOR ACTIVO — Descubriendo contenido nuevo</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ─── Masonry Grid ─── */}
      <div className="max-w-7xl mx-auto px-4">
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="shimmer rounded-2xl" style={{ height: `${200 + Math.random() * 200}px` }} />
            ))}
          </div>
        ) : (
          <Masonry
            breakpointCols={BREAKPOINT_COLS}
            className="masonry-grid"
            columnClassName="masonry-grid-column"
          >
            {filtered.map((pin, index) => (
              <motion.div
                key={pin._id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <PinCard
                  pin={pin}
                  onClick={setSelectedPin}
                />
              </motion.div>
            ))}
          </Masonry>
        )}

        {filtered.length === 0 && !loading && (
          <motion.div
            className="text-center py-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="text-6xl mb-4">🏔️</div>
            <p className="text-white/40 text-lg font-medium" style={{ fontFamily: 'Space Grotesk' }}>
              No hay pines en esta categoría
            </p>
            <p className="text-white/25 text-sm mt-1">Prueba otra categoría o activa el Modo Explorador</p>
          </motion.div>
        )}
      </div>

      {/* ─── Pin Modal ─── */}
      <AnimatePresence>
        {selectedPin && (
          <PinModal
            pin={selectedPin}
            onClose={() => setSelectedPin(null)}
            onStartQuiz={handleStartQuiz}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
