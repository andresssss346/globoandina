import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BarChart2, Users, FileText, CheckCircle, XCircle, Plus, TrendingUp, Eye, Key } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

const METRICS = [
  { label: 'Usuarios Activos', value: 127, icon: Users, color: '#5DADE2', change: '+12%' },
  { label: 'Pins Totales', value: 243, icon: FileText, color: '#D4AC0D', change: '+8%' },
  { label: 'Quizzes Completados', value: 891, icon: TrendingUp, color: '#2ECC71', change: '+24%' },
  { label: 'Visitas Hoy', value: 456, icon: Eye, color: '#A569BD', change: '+5%' },
]

const CHART_DATA = [
  { name: 'Lun', pins: 24, quizzes: 45 },
  { name: 'Mar', pins: 31, quizzes: 67 },
  { name: 'Mié', pins: 18, quizzes: 54 },
  { name: 'Jue', pins: 42, quizzes: 89 },
  { name: 'Vie', pins: 38, quizzes: 76 },
  { name: 'Sáb', pins: 52, quizzes: 103 },
  { name: 'Dom', pins: 29, quizzes: 61 },
]

const PIE_DATA = [
  { name: 'Moda Andina', value: 22, color: '#E74C3C' },
  { name: 'Gastronomía', value: 28, color: '#F1C40F' },
  { name: 'Tradiciones', value: 20, color: '#2ECC71' },
  { name: 'Mitos', value: 15, color: '#A569BD' },
  { name: 'Saberes', value: 15, color: '#5DADE2' },
]

const PENDING_PINS = [
  { id: 1, titulo: 'Danzas del Huayno', autor: 'Carlos M.', categoria: 'tradiciones', fecha: 'hace 2h' },
  { id: 2, titulo: 'Receta de Chicha Morada', autor: 'María Q.', categoria: 'gastronomia', fecha: 'hace 4h' },
  { id: 3, titulo: 'El Tahuantinsuyo', autor: 'Diego P.', categoria: 'saberes', fecha: 'hace 1d' },
]

const DEMO_CODES = ['SANMATEO2024', 'GLOBANDINA01', 'ANDINO2025', 'CULTURAL2026']

export default function Admin() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [pendingPins, setPendingPins] = useState(PENDING_PINS)
  const [codes, setCodes] = useState(DEMO_CODES)
  const [newCode, setNewCode] = useState('')

  const handleApprove = (id) => setPendingPins(prev => prev.filter(p => p.id !== id))
  const handleReject = (id) => setPendingPins(prev => prev.filter(p => p.id !== id))

  const generateCode = () => {
    const code = 'ANDINO' + Math.floor(Math.random() * 9000 + 1000).toString()
    setCodes(prev => [...prev, code])
    setNewCode(code)
  }

  return (
    <div className="min-h-screen pb-20 pt-20 md:pt-24 px-4" style={{ background: '#0D0D0D' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div className="mb-6 flex items-center justify-between" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <div>
            <h1 className="text-3xl font-bold" style={{ fontFamily: 'Space Grotesk' }}>
              Panel <span className="gradient-text-gold">Administrativo</span>
            </h1>
            <p className="text-white/40 text-sm mt-1">IE San Mateo · GlobAndina</p>
          </div>
          <div className="flex items-center gap-2 text-[#2ECC71] text-sm glass-card px-4 py-2">
            <div className="w-2 h-2 rounded-full bg-[#2ECC71] animate-pulse" />
            Sistema en línea
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 rounded-xl mb-6 overflow-x-auto" style={{ background: 'rgba(255,255,255,0.04)' }}>
          {[
            { key: 'dashboard', label: '📊 Dashboard' },
            { key: 'contenido', label: '✅ Moderación' },
            { key: 'codigos', label: '🔑 Códigos' },
          ].map(t => (
            <button key={t.key}
              className={`flex-shrink-0 px-4 py-2 text-sm font-medium rounded-lg transition-all whitespace-nowrap ${
                activeTab === t.key ? 'bg-[#C0392B]/20 text-[#E74C3C]' : 'text-white/50 hover:text-white/70'
              }`}
              style={{ fontFamily: 'Space Grotesk' }}
              onClick={() => setActiveTab(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Dashboard */}
        {activeTab === 'dashboard' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {/* Metric cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {METRICS.map(({ label, value, icon: Icon, color, change }, i) => (
                <motion.div
                  key={label}
                  className="stat-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.03 }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <Icon size={20} style={{ color }} />
                    <span className="text-xs text-[#2ECC71] font-bold">{change}</span>
                  </div>
                  <p className="text-2xl font-bold text-white mb-1" style={{ fontFamily: 'Space Grotesk' }}>{value}</p>
                  <p className="text-xs text-white/40">{label}</p>
                </motion.div>
              ))}
            </div>

            {/* Charts */}
            <div className="grid md:grid-cols-3 gap-6 mb-6">
              {/* Bar chart */}
              <div className="md:col-span-2 glass-card p-5">
                <h3 className="text-sm font-bold text-white/60 mb-4 uppercase tracking-widest" style={{ fontFamily: 'Space Grotesk' }}>
                  📈 Actividad semanal
                </h3>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={CHART_DATA}>
                    <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" tick={{ fontSize: 11, fill: 'rgba(255,255,255,0.5)' }} />
                    <YAxis stroke="rgba(255,255,255,0.3)" tick={{ fontSize: 11, fill: 'rgba(255,255,255,0.5)' }} />
                    <Tooltip
                      contentStyle={{ background: 'rgba(13,13,13,0.95)', border: '1px solid rgba(212,172,13,0.2)', borderRadius: 12, fontFamily: 'Inter' }}
                      labelStyle={{ color: '#F5F0E8' }}
                    />
                    <Bar dataKey="pins" fill="#C0392B" radius={[4,4,0,0]} name="Pins" />
                    <Bar dataKey="quizzes" fill="#D4AC0D" radius={[4,4,0,0]} name="Quizzes" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Pie chart */}
              <div className="glass-card p-5">
                <h3 className="text-sm font-bold text-white/60 mb-4 uppercase tracking-widest" style={{ fontFamily: 'Space Grotesk' }}>
                  🍕 Por categoría
                </h3>
                <ResponsiveContainer width="100%" height={160}>
                  <PieChart>
                    <Pie data={PIE_DATA} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value">
                      {PIE_DATA.map((entry, index) => (
                        <Cell key={index} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ background: 'rgba(13,13,13,0.95)', border: '1px solid rgba(212,172,13,0.2)', borderRadius: 12 }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-1 mt-2">
                  {PIE_DATA.map(d => (
                    <div key={d.name} className="flex items-center gap-2 text-xs">
                      <div className="w-2 h-2 rounded-full" style={{ background: d.color }} />
                      <span className="text-white/60">{d.name}</span>
                      <span className="ml-auto text-white/40">{d.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Content moderation */}
        {activeTab === 'contenido' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="glass-card p-5">
              <h3 className="text-lg font-bold mb-4" style={{ fontFamily: 'Space Grotesk' }}>
                📋 Pins pendientes de aprobación ({pendingPins.length})
              </h3>
              {pendingPins.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-5xl mb-3">✅</div>
                  <p className="text-white/40">Todo está revisado. ¡Buen trabajo!</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {pendingPins.map((pin, i) => (
                    <motion.div
                      key={pin.id}
                      className="flex items-center gap-4 p-4 rounded-xl"
                      style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <div className="flex-1">
                        <p className="font-bold text-white text-sm" style={{ fontFamily: 'Space Grotesk' }}>{pin.titulo}</p>
                        <p className="text-xs text-white/40 mt-0.5">Por {pin.autor} · {pin.categoria} · {pin.fecha}</p>
                      </div>
                      <div className="flex gap-2">
                        <motion.button
                          className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#2ECC71]/20 text-[#2ECC71] hover:bg-[#2ECC71]/30 transition-colors"
                          onClick={() => handleApprove(pin.id)}
                          whileTap={{ scale: 0.85 }}
                          title="Aprobar"
                        >
                          <CheckCircle size={16} />
                        </motion.button>
                        <motion.button
                          className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#C0392B]/20 text-[#E74C3C] hover:bg-[#C0392B]/30 transition-colors"
                          onClick={() => handleReject(pin.id)}
                          whileTap={{ scale: 0.85 }}
                          title="Rechazar"
                        >
                          <XCircle size={16} />
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Access codes */}
        {activeTab === 'codigos' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="glass-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold" style={{ fontFamily: 'Space Grotesk' }}>
                  🔑 Códigos de Acceso Institucional
                </h3>
                <motion.button
                  className="btn-gold flex items-center gap-2 text-sm"
                  onClick={generateCode}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Plus size={14} />
                  Generar código
                </motion.button>
              </div>

              {newCode && (
                <AnimatePresence>
                  <motion.div
                    className="p-3 rounded-xl mb-4 flex items-center gap-3"
                    style={{ background: 'rgba(212,172,13,0.1)', border: '1px solid rgba(212,172,13,0.3)' }}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <Key size={16} color="#D4AC0D" />
                    <span className="font-bold text-[#D4AC0D]" style={{ fontFamily: 'Space Grotesk' }}>Nuevo código: {newCode}</span>
                    <button
                      className="ml-auto text-xs text-white/40 hover:text-white/70"
                      onClick={() => navigator.clipboard?.writeText(newCode)}
                    >
                      📋 Copiar
                    </button>
                  </motion.div>
                </AnimatePresence>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {codes.map((code, i) => (
                  <motion.div
                    key={code}
                    className="flex items-center justify-between p-3 rounded-xl"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <div className="flex items-center gap-2">
                      <Key size={14} color="#D4AC0D" />
                      <span className="font-mono font-bold text-white/80" style={{ fontFamily: 'Space Grotesk' }}>{code}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-[#2ECC71]">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#2ECC71]" />
                      Activo
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
