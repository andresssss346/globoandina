import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, Clock, MapPin, Users, ChevronLeft, ChevronRight, Bell } from 'lucide-react'

const MONTHS = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']
const DAYS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb']

const EVENTS = [
  {
    id: 1, titulo: 'Inti Raymi Virtual', fecha: new Date(2026, 5, 24),
    categoria: 'tradiciones', color: '#2ECC71',
    descripcion: 'Celebración del solsticio de verano con performances andinos.',
    lugar: 'Auditorio IE San Mateo', inscritos: 34, maxInscritos: 50,
    emoji: '🌞',
  },
  {
    id: 2, titulo: 'Taller de Tejidos Andinos', fecha: new Date(2026, 2, 15),
    categoria: 'moda', color: '#E74C3C',
    descripcion: 'Aprende técnicas de tejido ancestral con materiales naturales.',
    lugar: 'Aula Cultural', inscritos: 18, maxInscritos: 25, emoji: '🧶',
  },
  {
    id: 3, titulo: 'Festival Gastronómico Cultural', fecha: new Date(2026, 2, 22),
    categoria: 'gastronomia', color: '#F1C40F',
    descripcion: 'Muestra de platos típicos andinos preparados por los estudiantes.',
    lugar: 'Patio Central', inscritos: 67, maxInscritos: 100, emoji: '🌽',
  },
  {
    id: 4, titulo: 'Concurso de Mitos y Leyendas', fecha: new Date(2026, 3, 5),
    categoria: 'mitos', color: '#A569BD',
    descripcion: 'Competition de narración oral de mitos y leyendas andinas.',
    lugar: 'Teatro escolar', inscritos: 22, maxInscritos: 40, emoji: '🌌',
  },
  {
    id: 5, titulo: 'Charla: Medicina Ancestral', fecha: new Date(2026, 3, 18),
    categoria: 'saberes', color: '#5DADE2',
    descripcion: 'Con el curandero local Don Aurelio. Plantas medicinales andinas.',
    lugar: 'Aula Magna', inscritos: 45, maxInscritos: 60, emoji: '🌿',
  },
]

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate()
}

function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay()
}

export default function Agenda() {
  const today = new Date()
  const [viewDate, setViewDate] = useState(today)
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [inscribed, setInscribed] = useState([])

  const year = viewDate.getFullYear()
  const month = viewDate.getMonth()
  const daysInMonth = getDaysInMonth(year, month)
  const firstDay = getFirstDayOfMonth(year, month)

  const eventsThisMonth = EVENTS.filter(e => e.fecha.getMonth() === month && e.fecha.getFullYear() === year)
  const upcomingEvents = EVENTS.filter(e => e.fecha >= today).sort((a, b) => a.fecha - b.fecha)

  const getEventsForDay = (day) => {
    return eventsThisMonth.filter(e => e.fecha.getDate() === day)
  }

  const nextEvent = upcomingEvents[0]
  const daysUntil = nextEvent ? Math.ceil((nextEvent.fecha - today) / (1000 * 60 * 60 * 24)) : null

  return (
    <div className="min-h-screen mesh-bg pt-20 md:pt-24 pb-20 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div className="mb-6" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold" style={{ fontFamily: 'Space Grotesk' }}>
            <span className="gradient-text-gold">Agenda</span> Cultural
          </h1>
          <p className="text-white/40 text-sm mt-1">Eventos y actividades de la comunidad andina</p>
        </motion.div>

        {/* Next event countdown */}
        {nextEvent && (
          <motion.div
            className="glass-card p-5 mb-6 flex items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ border: `1px solid ${nextEvent.color}40` }}
          >
            <div className="text-4xl">{nextEvent.emoji}</div>
            <div className="flex-1">
              <p className="text-xs text-white/40 mb-0.5">⏳ Próximo evento</p>
              <h3 className="font-bold text-white" style={{ fontFamily: 'Space Grotesk' }}>{nextEvent.titulo}</h3>
              <p className="text-sm text-white/50 mt-0.5">{nextEvent.lugar}</p>
            </div>
            <div className="text-center">
              <motion.div
                className="text-3xl font-bold"
                style={{ color: nextEvent.color, fontFamily: 'Space Grotesk' }}
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {daysUntil}
              </motion.div>
              <p className="text-xs text-white/40">días</p>
            </div>
          </motion.div>
        )}

        <div className="grid md:grid-cols-3 gap-6">
          {/* Calendar */}
          <div className="md:col-span-2">
            <div className="glass-card p-5">
              {/* Month navigation */}
              <div className="flex items-center justify-between mb-4">
                <motion.button
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/08 transition-colors text-white/60"
                  onClick={() => setViewDate(new Date(year, month - 1, 1))}
                  whileTap={{ scale: 0.9 }}
                >
                  <ChevronLeft size={16} />
                </motion.button>
                <h2 className="text-lg font-bold text-white" style={{ fontFamily: 'Space Grotesk' }}>
                  {MONTHS[month]} {year}
                </h2>
                <motion.button
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/08 transition-colors text-white/60"
                  onClick={() => setViewDate(new Date(year, month + 1, 1))}
                  whileTap={{ scale: 0.9 }}
                >
                  <ChevronRight size={16} />
                </motion.button>
              </div>

              {/* Day headers */}
              <div className="grid grid-cols-7 mb-2">
                {DAYS.map(d => (
                  <div key={d} className="text-center text-xs text-white/30 py-1 font-medium" style={{ fontFamily: 'Space Grotesk' }}>
                    {d}
                  </div>
                ))}
              </div>

              {/* Calendar grid */}
              <div className="grid grid-cols-7 gap-0.5">
                {/* Empty cells */}
                {[...Array(firstDay)].map((_, i) => <div key={`empty-${i}`} />)}
                {/* Day cells */}
                {[...Array(daysInMonth)].map((_, i) => {
                  const day = i + 1
                  const dayEvents = getEventsForDay(day)
                  const isToday = today.getDate() === day && today.getMonth() === month && today.getFullYear() === year

                  return (
                    <motion.div
                      key={day}
                      className={`relative p-1 rounded-lg text-center cursor-pointer transition-all min-h-10 flex flex-col items-center ${
                        isToday ? 'bg-[#C0392B]/20 border border-[#C0392B]/40' :
                        dayEvents.length > 0 ? 'hover:bg-white/05' : 'hover:bg-white/03'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      onClick={() => dayEvents.length > 0 && setSelectedEvent(dayEvents[0])}
                    >
                      <span className={`text-sm ${isToday ? 'text-[#E74C3C] font-bold' : 'text-white/70'}`}
                        style={{ fontFamily: 'Space Grotesk' }}>
                        {day}
                      </span>
                      {/* Event dots */}
                      {dayEvents.length > 0 && (
                        <div className="flex gap-0.5 mt-0.5 flex-wrap justify-center">
                          {dayEvents.slice(0, 3).map(ev => (
                            <div key={ev.id} className="w-1.5 h-1.5 rounded-full" style={{ background: ev.color }} />
                          ))}
                        </div>
                      )}
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Upcoming events list */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white/60 uppercase tracking-widest" style={{ fontFamily: 'Space Grotesk' }}>
              🗓️ Próximos eventos
            </h3>
            {upcomingEvents.slice(0, 4).map((event, i) => (
              <motion.div
                key={event.id}
                className="glass-card p-4 cursor-pointer"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setSelectedEvent(event)}
                whileHover={{ x: 4 }}
                style={{ borderColor: `${event.color}30` }}
              >
                <div className="flex items-start gap-3">
                  <div className="text-2xl">{event.emoji}</div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-white truncate" style={{ fontFamily: 'Space Grotesk' }}>{event.titulo}</h4>
                    <p className="text-xs text-white/40 mt-0.5">
                      {event.fecha.toLocaleDateString('es-CO', { day: 'numeric', month: 'short' })} · {event.lugar}
                    </p>
                    <div className="flex items-center gap-1 mt-1">
                      <Users size={10} style={{ color: event.color }} />
                      <span className="text-[10px]" style={{ color: event.color }}>
                        {event.inscritos}/{event.maxInscritos}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Event detail modal */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedEvent(null)}
          >
            <motion.div
              className="modal-content p-6 max-w-md"
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95 }}
              onClick={e => e.stopPropagation()}
            >
              <div className="text-5xl mb-3">{selectedEvent.emoji}</div>
              <span className="badge badge-tradiciones mb-3 inline-block">{selectedEvent.categoria}</span>
              <h2 className="text-2xl font-bold mb-2 text-white" style={{ fontFamily: 'Space Grotesk' }}>
                {selectedEvent.titulo}
              </h2>
              <p className="text-white/60 text-sm mb-4">{selectedEvent.descripcion}</p>
              <div className="space-y-2 mb-5">
                <div className="flex items-center gap-2 text-sm text-white/50">
                  <Calendar size={14} style={{ color: selectedEvent.color }} />
                  {selectedEvent.fecha.toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' })}
                </div>
                <div className="flex items-center gap-2 text-sm text-white/50">
                  <MapPin size={14} style={{ color: selectedEvent.color }} />
                  {selectedEvent.lugar}
                </div>
                <div className="flex items-center gap-2 text-sm text-white/50">
                  <Users size={14} style={{ color: selectedEvent.color }} />
                  {selectedEvent.inscritos} de {selectedEvent.maxInscritos} participantes
                </div>
              </div>
              {/* Inscription progress */}
              <div className="mb-5">
                <div className="flex justify-between text-xs text-white/40 mb-1">
                  <span>Cupos ocupados</span>
                  <span>{Math.round(selectedEvent.inscritos / selectedEvent.maxInscritos * 100)}%</span>
                </div>
                <div className="progress-bar">
                  <motion.div
                    className="progress-fill"
                    initial={{ width: 0 }}
                    animate={{ width: `${selectedEvent.inscritos / selectedEvent.maxInscritos * 100}%` }}
                    transition={{ duration: 0.8 }}
                    style={{ background: selectedEvent.color }}
                  />
                </div>
              </div>
              <motion.button
                className={`w-full py-3 rounded-xl font-bold text-sm transition-all ${
                  inscribed.includes(selectedEvent.id)
                    ? 'bg-[#2ECC71]/20 text-[#2ECC71] border border-[#2ECC71]/40'
                    : 'btn-primary'
                }`}
                onClick={() => {
                  setInscribed(prev =>
                    prev.includes(selectedEvent.id)
                      ? prev.filter(id => id !== selectedEvent.id)
                      : [...prev, selectedEvent.id]
                  )
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                style={{ fontFamily: 'Space Grotesk' }}
              >
                {inscribed.includes(selectedEvent.id) ? '✓ Inscrito' : '📋 Inscribirse'}
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
