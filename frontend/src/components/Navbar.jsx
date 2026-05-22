import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import {
  Home, User, Calendar, MessageCircle, Map,
  LogOut, Sun, Moon, Menu, X, Shield, Compass
} from 'lucide-react'

const navLinks = [
  { to: '/feed', label: 'Feed', icon: Home },
  { to: '/community', label: 'Comunidad', icon: MessageCircle },
  { to: '/agenda', label: 'Agenda', icon: Calendar },
  { to: '/mapa', label: 'Mapa', icon: Map },
  { to: '/explorador', label: 'Explorador', icon: Compass },
]

export default function Navbar() {
  const { user, logout } = useAuth()
  const { isDark, toggleTheme } = useTheme()
  const location = useLocation()
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <>
      {/* ─── Desktop Floating Navbar ─── */}
      <motion.nav
        className="navbar hidden md:flex"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
        style={{
          background: scrolled ? 'rgba(13,13,13,0.9)' : 'rgba(13,13,13,0.6)',
        }}
      >
        {/* Logo */}
        <Link to="/feed" className="flex items-center gap-2 mr-4">
          <motion.div
            whileHover={{ rotate: 90 }}
            transition={{ duration: 0.4 }}
            className="w-8 h-8"
          >
            <svg viewBox="0 0 100 100" fill="none" width="32" height="32">
              <rect x="30" y="10" width="40" height="20" fill="#D4AC0D"/>
              <rect x="30" y="70" width="40" height="20" fill="#D4AC0D"/>
              <rect x="10" y="30" width="20" height="40" fill="#D4AC0D"/>
              <rect x="70" y="30" width="20" height="40" fill="#D4AC0D"/>
              <rect x="30" y="30" width="40" height="40" fill="#D4AC0D"/>
              <rect x="38" y="38" width="24" height="24" fill="#0D0D0D"/>
              <circle cx="50" cy="50" r="5" fill="#C0392B"/>
            </svg>
          </motion.div>
          <span className="font-bold text-base" style={{ fontFamily: 'Space Grotesk' }}>
            <span className="gradient-text-red">Glob</span>
            <span className="gradient-text-gold">Andina</span>
          </span>
        </Link>

        <div className="h-5 w-px bg-white/10 mx-1" />

        {/* Nav Links */}
        <div className="flex items-center gap-1 flex-1">
          {navLinks.map(({ to, label, icon: Icon }) => {
            const isActive = location.pathname === to
            return (
              <Link key={to} to={to}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-[#C0392B]/20 text-[#E74C3C] border border-[#C0392B]/40'
                      : 'text-white/60 hover:text-white hover:bg-white/05'
                  }`}
                  style={{ fontFamily: 'Space Grotesk' }}
                >
                  <Icon size={14} />
                  {label}
                </motion.div>
              </Link>
            )
          })}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {/* Theme toggle */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleTheme}
            className="w-8 h-8 flex items-center justify-center rounded-full text-white/60 hover:text-[#D4AC0D] transition-colors"
          >
            {isDark ? <Sun size={14} /> : <Moon size={14} />}
          </motion.button>

          {/* Admin link */}
          {user?.isAdmin && (
            <Link to="/admin">
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-[#D4AC0D]/10 text-[#D4AC0D] hover:bg-[#D4AC0D]/20 transition-colors"
              >
                <Shield size={14} />
              </motion.div>
            </Link>
          )}

          {/* Profile */}
          <Link to="/perfil">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 px-2 py-1 rounded-full hover:bg-white/05 transition-all"
            >
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.nombre}
                  className="w-7 h-7 rounded-full object-cover border border-[#C0392B]/50"
                />
              ) : (
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#C0392B] to-[#D4AC0D] flex items-center justify-center text-xs font-bold">
                  {user?.nombre?.charAt(0) || '?'}
                </div>
              )}
              <span className="text-xs text-white/70 font-medium hidden lg:block" style={{ fontFamily: 'Space Grotesk' }}>
                {user?.nombre?.split(' ')[0] || 'Perfil'}
              </span>
            </motion.div>
          </Link>

          {/* Logout */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleLogout}
            className="w-8 h-8 flex items-center justify-center rounded-full text-white/40 hover:text-[#E74C3C] transition-colors"
          >
            <LogOut size={14} />
          </motion.button>
        </div>
      </motion.nav>

      {/* ─── Mobile Top Bar ─── */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3"
        style={{ background: 'rgba(13,13,13,0.85)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.07)' }}
      >
        <Link to="/feed" className="flex items-center gap-2">
          <span className="font-bold text-lg" style={{ fontFamily: 'Space Grotesk' }}>
            <span className="gradient-text-red">Glob</span>
            <span className="gradient-text-gold">Andina</span>
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <button onClick={toggleTheme} className="text-white/60 p-2">
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button onClick={() => setMobileOpen(true)} className="text-white/60 p-2">
            <Menu size={20} />
          </button>
        </div>
      </div>

      {/* ─── Mobile Sidebar Drawer ─── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/60 z-50 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              className="fixed right-0 top-0 bottom-0 w-72 z-50 md:hidden flex flex-col p-6 gap-4"
              style={{ background: 'rgba(13,13,13,0.97)', borderLeft: '1px solid rgba(255,255,255,0.08)' }}
              initial={{ x: 300 }}
              animate={{ x: 0 }}
              exit={{ x: 300 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <div className="flex justify-between items-center mb-4">
                <span className="text-white/60 text-sm" style={{ fontFamily: 'Space Grotesk' }}>Menú</span>
                <button onClick={() => setMobileOpen(false)}>
                  <X size={20} className="text-white/60" />
                </button>
              </div>
              {navLinks.map(({ to, label, icon: Icon }) => (
                <Link key={to} to={to} onClick={() => setMobileOpen(false)}>
                  <div className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
                    location.pathname === to ? 'bg-[#C0392B]/20 text-[#E74C3C]' : 'text-white/70 hover:bg-white/05'
                  }`} style={{ fontFamily: 'Space Grotesk' }}>
                    <Icon size={18} />
                    {label}
                  </div>
                </Link>
              ))}
              <div className="mt-auto border-t border-white/08 pt-4">
                <Link to="/perfil" onClick={() => setMobileOpen(false)}>
                  <div className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/70 hover:bg-white/05">
                    <User size={18} />
                    Mi Perfil
                  </div>
                </Link>
                <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-xl text-[#E74C3C]/80 hover:bg-[#C0392B]/10 w-full transition-all">
                  <LogOut size={18} />
                  Cerrar Sesión
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ─── Mobile Bottom Nav ─── */}
      <div className="bottom-nav justify-around items-center pb-safe">
        {navLinks.slice(0, 5).map(({ to, icon: Icon, label }) => {
          const isActive = location.pathname === to
          return (
            <Link key={to} to={to} className="flex flex-col items-center gap-0.5 flex-1">
              <div className={`p-2 rounded-xl transition-all ${isActive ? 'bg-[#C0392B]/20 text-[#E74C3C]' : 'text-white/40'}`}>
                <Icon size={20} />
              </div>
              <span className="text-[9px] text-white/40" style={{ fontFamily: 'Space Grotesk' }}>{label}</span>
            </Link>
          )
        })}
        <Link to="/perfil" className="flex flex-col items-center gap-0.5 flex-1">
          <div className={`p-2 rounded-xl transition-all ${location.pathname === '/perfil' ? 'bg-[#C0392B]/20 text-[#E74C3C]' : 'text-white/40'}`}>
            <User size={20} />
          </div>
          <span className="text-[9px] text-white/40" style={{ fontFamily: 'Space Grotesk' }}>Perfil</span>
        </Link>
      </div>
    </>
  )
}
