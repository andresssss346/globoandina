import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import api from '../utils/api'
import { Eye, EyeOff, ArrowRight, Lock, User, Hash } from 'lucide-react'

const DEMO_CODES = ['SANMATEO2024', 'GLOBANDINA01', 'ANDINO2025']

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [mode, setMode] = useState('login') // 'login' | 'register'
  const [form, setForm] = useState({ nombre: '', email: '', password: '', codigoAcceso: '', grado: '10' })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    // MODO DEMO: Login instantáneo sin backend
    if (mode === 'login') {
      // Cualquier email/password funciona en modo demo
      const demoUser = {
        _id: 'demo123',
        nombre: form.email.split('@')[0] || 'Estudiante Andino',
        email: form.email || 'estudiante@sanmateo.edu',
        grado: '10',
        nivel: 'explorador',
        puntos: 150,
        avatar: '',
        isAdmin: false
      }
      const demoToken = 'demo_token_' + Date.now()

      // Simular delay pequeño
      setTimeout(() => {
        login(demoUser, demoToken)
        navigate('/feed')
      }, 800)
      return
    }

    // Registro normal (necesita backend)
    try {
      const endpoint = '/auth/register'
      const payload = form
      const { data } = await api.post(endpoint, payload)
      login(data.user, data.token)
      navigate('/feed')
    } catch (err) {
      setError(err.response?.data?.message || 'Algo salió mal. Verifica tus datos.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden">
      {/* Animated mesh background */}
      <div className="absolute inset-0 mesh-bg" />

      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, #D4AC0D 0, #D4AC0D 1px, transparent 0, transparent 50%)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Floating shapes */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: `${80 + i * 40}px`,
            height: `${80 + i * 40}px`,
            background: i % 2 === 0
              ? 'radial-gradient(circle, rgba(192,57,43,0.15), transparent)'
              : 'radial-gradient(circle, rgba(212,172,13,0.1), transparent)',
            left: `${10 + (i * 15)}%`,
            top: `${10 + (i * 12)}%`,
          }}
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -20, 30, 0],
            scale: [1, 1.1, 0.9, 1],
          }}
          transition={{ duration: 8 + i * 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      <div className="relative z-10 w-full max-w-md px-4">
        {/* Logo */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="flex justify-center mb-3"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          >
            <svg viewBox="0 0 100 100" fill="none" width="56" height="56">
              <rect x="30" y="10" width="40" height="20" fill="#D4AC0D" />
              <rect x="30" y="70" width="40" height="20" fill="#D4AC0D" />
              <rect x="10" y="30" width="20" height="40" fill="#D4AC0D" />
              <rect x="70" y="30" width="20" height="40" fill="#D4AC0D" />
              <rect x="30" y="30" width="40" height="40" fill="#D4AC0D" />
              <rect x="38" y="38" width="24" height="24" fill="#0D0D0D" />
              <circle cx="50" cy="50" r="5" fill="#C0392B" />
            </svg>
          </motion.div>
          <h1 className="text-4xl font-bold" style={{ fontFamily: 'Space Grotesk' }}>
            <span className="gradient-text-red">Glob</span>
            <span className="gradient-text-gold">Andina</span>
          </h1>
          <p className="text-sm text-white/40 mt-1 tracking-widest uppercase" style={{ fontFamily: 'Inter' }}>
            IE San Mateo · Cultura Viva
          </p>
        </motion.div>

        {/* Card */}
        <motion.div
          className="glass-card p-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Mode toggle */}
          <div className="flex rounded-xl p-1 mb-6" style={{ background: 'rgba(255,255,255,0.05)' }}>
            {['login', 'register'].map(m => (
              <motion.button
                key={m}
                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all capitalize ${mode === m ? 'bg-[#C0392B] text-white' : 'text-white/50 hover:text-white/80'
                  }`}
                style={{ fontFamily: 'Space Grotesk' }}
                onClick={() => { setMode(m); setError('') }}
                whileTap={{ scale: 0.97 }}
              >
                {m === 'login' ? '🔑 Iniciar Sesión' : '✨ Registrarse'}
              </motion.button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.form
              key={mode}
              initial={{ opacity: 0, x: mode === 'login' ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: mode === 'login' ? 20 : -20 }}
              transition={{ duration: 0.3 }}
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              {mode === 'register' && (
                <>
                  <div className="relative">
                    <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                    <input
                      type="text"
                      placeholder="Nombre completo"
                      className="input-andean pl-10"
                      value={form.nombre}
                      onChange={e => setForm(p => ({ ...p, nombre: e.target.value }))}
                      required
                    />
                  </div>
                  <select
                    className="input-andean"
                    value={form.grado}
                    onChange={e => setForm(p => ({ ...p, grado: e.target.value }))}
                    style={{ background: 'rgba(255,255,255,0.05)', color: '#F5F0E8' }}
                  >
                    <option value="10" style={{ background: '#0D0D0D' }}>10° Grado</option>
                    <option value="11" style={{ background: '#0D0D0D' }}>11° Grado</option>
                  </select>
                  <div className="relative">
                    <Hash size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                    <input
                      type="text"
                      placeholder="Código institucional (ej: SANMATEO2024)"
                      className="input-andean pl-10 uppercase"
                      value={form.codigoAcceso}
                      onChange={e => setForm(p => ({ ...p, codigoAcceso: e.target.value.toUpperCase() }))}
                      required
                    />
                  </div>
                  {/* Hint */}
                  <p className="text-[11px] text-white/30 text-center" style={{ fontFamily: 'Inter' }}>
                    Usa: <span className="text-[#D4AC0D]/70">SANMATEO2024</span> para demo
                  </p>
                </>
              )}

              <input
                type="email"
                placeholder="Correo institucional"
                className="input-andean"
                value={form.email}
                onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                required
              />

              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                <input
                  type={showPass ? 'text' : 'password'}
                  placeholder="Contraseña"
                  className="input-andean pl-10 pr-10"
                  value={form.password}
                  onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                  required
                />
                <button
                  type="button"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60"
                  onClick={() => setShowPass(p => !p)}
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>

              {error && (
                <motion.div
                  className="px-4 py-3 rounded-xl text-sm text-[#E74C3C]"
                  style={{ background: 'rgba(192,57,43,0.15)', border: '1px solid rgba(192,57,43,0.3)' }}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  ⚠️ {error}
                </motion.div>
              )}

              <motion.button
                type="submit"
                className="btn-primary w-full flex items-center justify-center gap-2 mt-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={loading}
              >
                {loading ? (
                  <motion.div
                    className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                  />
                ) : (
                  <>
                    {mode === 'login' ? 'Entrar al mundo andino' : 'Crear mi cuenta'}
                    <ArrowRight size={16} />
                  </>
                )}
              </motion.button>
            </motion.form>
          </AnimatePresence>
        </motion.div>

        {/* Footer */}
        <motion.p
          className="text-center text-xs text-white/25 mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          style={{ fontFamily: 'Inter' }}
        >
          🏔️ Acceso exclusivo para estudiantes de IE San Mateo
        </motion.p>
      </div>
    </div>
  )
}
