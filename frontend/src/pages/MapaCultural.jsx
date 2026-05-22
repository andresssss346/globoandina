import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// SVG paths representing regions of the Andean area
// These are simplified shapes for different Andean regions/departments
const REGIONS = [
  {
    id: 'cajamarca',
    name: 'Cajamarca',
    emoji: '🏔️',
    cx: 165, cy: 115,
    path: 'M140,85 L175,80 L195,100 L185,130 L165,145 L140,130 L130,110 Z',
    content: {
      description: 'Tierra de carnavales, antiguas mingas y la cultura Cajamarca. Cuna de la resistencia inca frente a la conquista.',
      pines: ['Carnaval de Cajamarca', 'Baños del Inca', 'Ventanillas de Otuzco'],
      tradicion: 'Carnaval de Cajamarca — el más grande de Perú',
      comida: 'Cuy con papas, chicha de jora, humitas',
    }
  },
  {
    id: 'cusco',
    name: 'Cusco',
    emoji: '⭐',
    cx: 200, cy: 240,
    path: 'M175,210 L215,205 L235,225 L225,255 L200,265 L178,250 L168,230 Z',
    content: {
      description: 'Capital del Tahuantinsuyo, el corazón del Imperio Inca. Ciudad patrimonio cultural de la humanidad.',
      pines: ['Machu Picchu', 'Sacsayhuamán', 'El Inti Raymi'],
      tradicion: 'Inti Raymi — Fiesta del Sol (24 de junio)',
      comida: 'Cuy chactado, chicha, choclo con queso',
    }
  },
  {
    id: 'puno',
    name: 'Puno',
    emoji: '🌊',
    cx: 215, cy: 295,
    path: 'M185,268 L225,262 L245,282 L238,312 L215,322 L190,310 L178,290 Z',
    content: {
      description: 'Altiplano andino y el Lago Titicaca, cuna de las culturas Pukara, Tiwanaku y Aymara.',
      pines: ['Lago Titicaca', 'Isla de los Uros', 'Sillustani'],
      tradicion: 'Candelaria — danzas tradicionales del altiplano',
      comida: 'Trucha, chairo, quinua',
    }
  },
  {
    id: 'ayacucho',
    name: 'Ayacucho',
    emoji: '🌺',
    cx: 170, cy: 215,
    path: 'M145,190 L178,185 L195,205 L188,232 L165,245 L142,230 L132,212 Z',
    content: {
      description: 'Ciudad guerrera e histórica. Sus retablos ayacuchanos son patrimonio cultural del Perú.',
      pines: ['Semana Santa de Ayacucho', 'Retablos ayacuchanos', 'Huari'],
      tradicion: 'Semana Santa de Ayacucho — la más grande de América',
      comida: 'Puca picante, mondongo, chicha de jora',
    }
  },
  {
    id: 'apurimac',
    name: 'Apurímac',
    emoji: '🪆',
    cx: 185, cy: 250,
    path: 'M162,228 L195,222 L212,244 L204,268 L182,278 L160,264 L150,244 Z',
    content: {
      description: 'El dios que habla. Tierra de la Kapaq Ñan y la música andina más pura.',
      pines: ['Choquequirao', 'Andahuaylazo', 'Textiles de Andahuaylas'],
      tradicion: 'Wayna Raymi — festival de la juventud andina',
      comida: 'Kapchi, chicharrón serrano, mazamorra morada',
    }
  },
  {
    id: 'ecuador',
    name: 'Ecuador Andino',
    emoji: '🌋',
    cx: 150, cy: 45,
    path: 'M120,22 L162,18 L178,38 L170,62 L148,72 L122,60 L110,40 Z',
    content: {
      description: 'Los Andes ecuatorianos, tierra de volcanes nevados y la ciudad andina de Quito, patrimonio mundial.',
      pines: ['Cotopaxi', 'Otavalo', 'Quilotoa'],
      tradicion: 'Inti Raymi ecuatoriano en Otavalo',
      comida: 'Cuy asado, locro de papa, chicha de jora',
    }
  },
  {
    id: 'colombia',
    name: 'Andes Colombianos',
    emoji: '☕',
    cx: 140, cy: -10,
    path: 'M112,-30 L152,-35 L168,-18 L160,8 L138,18 L112,6 L100,-12 Z',
    content: {
      description: 'Los Andes colombianos albergan la cultura Muisca, los tejidos Wayuu y la música vallenata andina.',
      pines: ['Ciudad Pérdida', 'Eje Cafetero', 'Popayán'],
      tradicion: 'Carnaval de Blancos y Negros (Pasto)',
      comida: 'Ajiaco, bandeja paisa, tamal',
    }
  },
  {
    id: 'bolivia',
    name: 'Bolivia',
    emoji: '🎭',
    cx: 248, cy: 290,
    path: 'M222,262 L262,256 L280,278 L272,308 L248,320 L222,306 L210,284 Z',
    content: {
      description: 'El Tiwanaku, la Puerta del Sol y el Carnaval de Oruro hacen de Bolivia un centro cultural andino único.',
      pines: ['Tiwanaku', 'Salar de Uyuni', 'Carnaval de Oruro'],
      tradicion: 'Carnaval de Oruro — folklore andino vibrante',
      comida: 'Pique macho, api, tucumanas',
    }
  },
]

export default function MapaCultural() {
  const [selectedRegion, setSelectedRegion] = useState(null)
  const [hoveredRegion, setHoveredRegion] = useState(null)

  return (
    <div className="min-h-screen mesh-bg pt-20 md:pt-24 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div className="mb-6" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold" style={{ fontFamily: 'Space Grotesk' }}>
            Mapa <span className="gradient-text-gold">Cultural Andino</span>
          </h1>
          <p className="text-white/40 text-sm mt-1">Explora las regiones y su patrimonio cultural · Haz clic en una región</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* SVG Map */}
          <motion.div
            className="glass-card p-4 overflow-hidden"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="relative" style={{ paddingBottom: '110%' }}>
              <svg
                viewBox="80 -60 220 440"
                className="absolute inset-0 w-full h-full"
                style={{ filter: 'drop-shadow(0 0 20px rgba(212,172,13,0.15))' }}
              >
                {/* Background continent shape */}
                <path
                  d="M110,-50 L180,-55 L200,-35 L220,-20 L260,50 L280,130 L290,200 L285,280 L270,340 L250,360 L220,350 L185,330 L160,300 L140,260 L120,200 L105,150 L95,90 L100,20 Z"
                  fill="rgba(26,58,92,0.1)"
                  stroke="rgba(212,172,13,0.15)"
                  strokeWidth="1"
                />

                {/* Mountain range decoration */}
                <path d="M140,80 L155,60 L170,80 L185,55 L200,80 L215,65 L230,80"
                  fill="none" stroke="rgba(212,172,13,0.2)" strokeWidth="1.5" strokeLinecap="round"/>
                <path d="M140,180 L155,160 L170,180 L185,155 L200,180"
                  fill="none" stroke="rgba(212,172,13,0.2)" strokeWidth="1.5" strokeLinecap="round"/>
                <path d="M145,270 L165,250 L185,270 L200,248 L218,270"
                  fill="none" stroke="rgba(212,172,13,0.2)" strokeWidth="1.5" strokeLinecap="round"/>

                {/* Regions */}
                {REGIONS.map(region => {
                  const isSelected = selectedRegion?.id === region.id
                  const isHovered = hoveredRegion === region.id
                  return (
                    <g key={region.id}>
                      <motion.path
                        d={region.path}
                        className="map-region"
                        fill={isSelected ? 'rgba(192,57,43,0.7)' : isHovered ? 'rgba(212,172,13,0.3)' : 'rgba(26,58,92,0.5)'}
                        stroke={isSelected || isHovered ? '#D4AC0D' : 'rgba(212,172,13,0.3)'}
                        strokeWidth={isSelected ? 2 : 1}
                        onClick={() => setSelectedRegion(region)}
                        onMouseEnter={() => setHoveredRegion(region.id)}
                        onMouseLeave={() => setHoveredRegion(null)}
                        animate={isSelected ? { scale: 1.02 } : { scale: 1 }}
                        style={{ transformOrigin: `${region.cx}px ${region.cy}px` }}
                      />
                      {/* Region label */}
                      <motion.g
                        className="pointer-events-none"
                        animate={{ opacity: isHovered || isSelected ? 1 : 0.7 }}
                      >
                        <text
                          x={region.cx}
                          y={region.cy - 4}
                          textAnchor="middle"
                          fontSize="6"
                          fill={isSelected ? '#D4AC0D' : 'rgba(245,240,232,0.8)'}
                          fontFamily="Space Grotesk"
                          fontWeight="600"
                        >
                          {region.emoji}
                        </text>
                        <text
                          x={region.cx}
                          y={region.cy + 6}
                          textAnchor="middle"
                          fontSize="5"
                          fill={isSelected ? '#D4AC0D' : 'rgba(245,240,232,0.6)'}
                          fontFamily="Space Grotesk"
                        >
                          {region.name}
                        </text>
                      </motion.g>
                    </g>
                  )
                })}

                {/* Legend labels */}
                <text x="90" y="390" fontSize="6" fill="rgba(245,240,232,0.3)" fontFamily="Space Grotesk">Norte (Colombia)</text>
                <text x="90" y="400" fontSize="6" fill="rgba(245,240,232,0.3)" fontFamily="Space Grotesk">Sur (Bolivia)</text>
              </svg>
            </div>
            <p className="text-center text-xs text-white/30 mt-2" style={{ fontFamily: 'Inter' }}>
              👆 Haz clic en una región para explorar su cultura
            </p>
          </motion.div>

          {/* Info Panel */}
          <div>
            <AnimatePresence mode="wait">
              {selectedRegion ? (
                <motion.div
                  key={selectedRegion.id}
                  className="glass-card p-6"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="text-4xl">{selectedRegion.emoji}</div>
                    <div>
                      <h2 className="text-2xl font-bold text-white" style={{ fontFamily: 'Space Grotesk' }}>
                        {selectedRegion.name}
                      </h2>
                      <p className="text-xs text-[#D4AC0D]">Región Andina</p>
                    </div>
                  </div>

                  <p className="text-sm text-white/60 mb-4 leading-relaxed">{selectedRegion.content.description}</p>

                  <div className="space-y-3">
                    <div className="glass p-3 rounded-xl">
                      <p className="text-xs text-[#D4AC0D] font-bold mb-1.5" style={{ fontFamily: 'Space Grotesk' }}>🎭 Tradición Destacada</p>
                      <p className="text-sm text-white/80">{selectedRegion.content.tradicion}</p>
                    </div>
                    <div className="glass p-3 rounded-xl">
                      <p className="text-xs text-[#D4AC0D] font-bold mb-1.5" style={{ fontFamily: 'Space Grotesk' }}>🌽 Gastronomía</p>
                      <p className="text-sm text-white/80">{selectedRegion.content.comida}</p>
                    </div>
                    <div className="glass p-3 rounded-xl">
                      <p className="text-xs text-[#D4AC0D] font-bold mb-1.5" style={{ fontFamily: 'Space Grotesk' }}>📌 Pins Relacionados</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedRegion.content.pines.map(pin => (
                          <span key={pin} className="text-xs px-2 py-1 rounded-full text-white/60"
                            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
                            {pin}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="placeholder"
                  className="glass-card p-8 text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="text-6xl mb-4">🗺️</div>
                  <h3 className="text-lg font-bold text-white mb-2" style={{ fontFamily: 'Space Grotesk' }}>
                    Explora los Andes
                  </h3>
                  <p className="text-white/40 text-sm">
                    Selecciona una región en el mapa para descubrir su cultura, tradiciones y gastronomía.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2 justify-center">
                    {REGIONS.map(r => (
                      <motion.button
                        key={r.id}
                        className="px-3 py-1.5 rounded-full text-sm text-white/50 hover:text-white transition-colors"
                        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
                        onClick={() => setSelectedRegion(r)}
                        whileHover={{ scale: 1.05 }}
                      >
                        {r.emoji} {r.name}
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}
