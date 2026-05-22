import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import SoundToggle from './components/SoundToggle'
import Login from './pages/Login'
import Feed from './pages/Feed'
import Profile from './pages/Profile'
import Quiz from './pages/Quiz'
import Community from './pages/Community'
import Agenda from './pages/Agenda'
import MapaCultural from './pages/MapaCultural'
import Admin from './pages/Admin'
import { Toaster } from 'react-hot-toast'

// Page transition wrapper
const PageTransition = ({ children }) => {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}

// Protected route
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth()
  if (loading) return null
  return user ? children : <Navigate to="/login" replace />
}

// Admin route
const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth()
  if (loading) return null
  return user?.isAdmin ? children : <Navigate to="/feed" replace />
}

// Layout with Navbar
const AppLayout = ({ children }) => {
  const { user } = useAuth()
  return (
    <>
      {user && <Navbar />}
      <PageTransition>{children}</PageTransition>
      {user && <SoundToggle />}
    </>
  )
}

// Main app with loading screen
function AppContent() {
  const [loading, setLoading] = useState(true)

  return (
    <div className="min-h-screen" style={{ background: '#0D0D0D' }}>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'rgba(20,20,20,0.95)',
            color: '#F5F0E8',
            border: '1px solid rgba(212,172,13,0.2)',
            borderRadius: '12px',
            fontFamily: 'Inter',
            fontSize: '14px',
          },
        }}
      />

      {/* Loading screen */}
      <AnimatePresence>
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {/* App */}
      {!loading && (
        <BrowserRouter>
          <Routes>
            {/* Public */}
            <Route path="/login" element={
              <AppLayout><Login /></AppLayout>
            } />

            {/* Protected */}
            <Route path="/feed" element={
              <ProtectedRoute>
                <AppLayout><Feed /></AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/perfil" element={
              <ProtectedRoute>
                <AppLayout><Profile /></AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/quiz/:id?" element={
              <ProtectedRoute>
                <AppLayout><Quiz /></AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/community" element={
              <ProtectedRoute>
                <AppLayout><Community /></AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/agenda" element={
              <ProtectedRoute>
                <AppLayout><Agenda /></AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/mapa" element={
              <ProtectedRoute>
                <AppLayout><MapaCultural /></AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/explorador" element={
              <ProtectedRoute>
                <AppLayout><Feed /></AppLayout>
              </ProtectedRoute>
            } />

            {/* Admin */}
            <Route path="/admin" element={
              <ProtectedRoute>
                <AppLayout><Admin /></AppLayout>
              </ProtectedRoute>
            } />

            {/* Redirects */}
            <Route path="/" element={<Navigate to="/feed" replace />} />
            <Route path="*" element={<Navigate to="/feed" replace />} />
          </Routes>
        </BrowserRouter>
      )}
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  )
}
