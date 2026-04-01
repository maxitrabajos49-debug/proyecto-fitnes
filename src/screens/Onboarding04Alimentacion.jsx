import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, UtensilsCrossed, Apple, Moon, Dumbbell, X, Clock } from 'lucide-react'

const STEP = 4
const TOTAL = 6

const COMIDAS_DIA = [
  { id: '2', label: '2 veces' },
  { id: '3', label: '3 veces' },
  { id: '4', label: '4 veces' },
  { id: '5+', label: '5 o más' },
]

const COLACIONES = [
  { id: 'media_manana', label: 'Media mañana', icon: Apple },
  { id: 'once', label: 'Once / Merienda', icon: UtensilsCrossed },
  { id: 'antes_dormir', label: 'Antes de dormir', icon: Moon },
  { id: 'post_entreno', label: 'Post entrenamiento', icon: Dumbbell },
  { id: 'ninguna', label: 'Ninguna', icon: X },
]

const TIEMPOS_COMIDA = ['6:00','7:00','7:30','8:00','8:30','9:00','9:30','10:00','11:00','12:00','12:30','13:00','13:30','14:00','14:30','15:00','19:00','19:30','20:00','20:30','21:00','22:00']

const variants = {
  enter: d => ({ opacity: 0, y: d * 40 }),
  center: { opacity: 1, y: 0 },
  exit: d => ({ opacity: 0, y: d * -40 }),
}

function TimeRow({ label, value, onChange }) {
  return (
    <div className="input-group">
      <label className="input-label">{label}</label>
      <div style={{ overflowX: 'auto', paddingBottom: 4 }}>
        <div style={{ display: 'flex', gap: 8, width: 'max-content' }}>
          {TIEMPOS_COMIDA.map(h => (
            <button key={h} className={`time-btn ${value === h ? 'selected' : ''}`} onClick={() => onChange(h)} style={{ flexShrink: 0, minWidth: 60 }}>
              {h}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Onboarding04Alimentacion({ goNext, goBack }) {
  const [cardStep, setCardStep] = useState(0)
  const [direction, setDirection] = useState(1)

  const [comidasDia, setComidasDia] = useState('')
  const [desayuno, setDesayuno] = useState('')
  const [almuerzo, setAlmuerzo] = useState('')
  const [cena, setCena] = useState('')
  const [colaciones, setColaciones] = useState([])

  const TOTAL_CARDS = 3

  const goCard = (n) => {
    setDirection(n > cardStep ? 1 : -1)
    setCardStep(n)
  }

  const handleBack = () => cardStep === 0 ? goBack() : goCard(cardStep - 1)

  const handleSelect = (setter, value, autoNext = false) => {
    setter(value)
    if (autoNext) setTimeout(() => goCard(cardStep + 1), 220)
  }

  const toggleColacion = (id) => {
    if (id === 'ninguna') { setColaciones(['ninguna']); return }
    const next = colaciones.filter(c => c !== 'ninguna')
    setColaciones(next.includes(id) ? next.filter(c => c !== id) : [...next, id])
  }

  const cards = [
    // Card 0: Cuántas comidas
    <div key="comidas" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 13, color: 'var(--purple-light)', fontWeight: 600, marginBottom: 6 }}>1 de {TOTAL_CARDS}</p>
        <h2 className="section-title">¿Cuántas veces comes al día?</h2>
        <p className="section-subtitle">Actualmente, sin cambios.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12, marginTop: 28 }}>
          {COMIDAS_DIA.map(c => (
            <div
              key={c.id}
              className={`option-card ${comidasDia === c.id ? 'selected' : ''}`}
              onClick={() => handleSelect(setComidasDia, c.id, true)}
              style={{ flexDirection: 'column', alignItems: 'center', padding: '28px 12px', gap: 8, textAlign: 'center' }}
            >
              <UtensilsCrossed size={22} color={comidasDia === c.id ? '#A78BFA' : 'var(--text-muted)'} strokeWidth={1.6} />
              <span style={{ fontSize: 16, fontWeight: 700 }}>{c.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>,

    // Card 1: Horarios
    <div key="horarios" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1, overflowY: 'auto' }}>
        <p style={{ fontSize: 13, color: 'var(--purple-light)', fontWeight: 600, marginBottom: 6 }}>2 de {TOTAL_CARDS}</p>
        <h2 className="section-title">Horarios de comidas</h2>
        <p className="section-subtitle">¿A qué hora comes normalmente?</p>
        <div style={{
          marginTop: 20,
          padding: '16px',
          background: 'rgba(139,92,246,0.05)',
          border: '1px solid rgba(139,92,246,0.15)',
          borderRadius: 16,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <Clock size={16} color="var(--purple-light)" strokeWidth={1.8} />
            <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--purple-light)' }}>Comidas principales</p>
          </div>
          <TimeRow label="Desayuno" value={desayuno} onChange={setDesayuno} />
          <TimeRow label="Almuerzo" value={almuerzo} onChange={setAlmuerzo} />
          <TimeRow label="Cena" value={cena} onChange={setCena} />
        </div>
      </div>
      <button
        className="btn-primary"
        disabled={!desayuno || !almuerzo || !cena}
        style={{ opacity: (desayuno && almuerzo && cena) ? 1 : 0.4, marginTop: 16 }}
        onClick={() => goCard(cardStep + 1)}
      >
        Siguiente →
      </button>
    </div>,

    // Card 2: Colaciones
    <div key="colaciones" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 13, color: 'var(--purple-light)', fontWeight: 600, marginBottom: 6 }}>3 de {TOTAL_CARDS}</p>
        <h2 className="section-title">¿Haces colaciones?</h2>
        <p className="section-subtitle">Snacks entre comidas principales.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, marginTop: 24 }}>
          {COLACIONES.map(c => {
            const Icon = c.icon
            return (
              <div
                key={c.id}
                className={`option-card ${colaciones.includes(c.id) ? 'selected' : ''}`}
                onClick={() => toggleColacion(c.id)}
                style={{ flexDirection: 'column', alignItems: 'flex-start', padding: '14px', gap: 8 }}
              >
                <Icon size={20} color={colaciones.includes(c.id) ? '#A78BFA' : 'var(--text-muted)'} strokeWidth={1.6} />
                <span style={{ fontSize: 13, fontWeight: 600 }}>{c.label}</span>
              </div>
            )
          })}
        </div>
      </div>
      <button
        className="btn-primary"
        style={{ marginTop: 16 }}
        onClick={() => goNext({ comidasDia, desayuno, almuerzo, cena, colaciones })}
      >
        Continuar →
      </button>
    </div>,
  ]

  return (
    <div className="screen">
      <div className="orb orb-purple" style={{ opacity: 0.6 }} />
      <div style={{ position: 'relative', zIndex: 1, flex: 1, display: 'flex', flexDirection: 'column' }}>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="back-btn"
            onClick={handleBack}
            style={{ position: 'static', marginBottom: 0 }}
          >
            <ChevronLeft size={18} color="var(--text-secondary)" />
          </motion.div>
          <div className="progress-container" style={{ flex: 1, marginBottom: 0 }}>
            {Array.from({ length: TOTAL }).map((_, i) => (
              <div key={i} className={`progress-dot ${i === STEP - 1 ? 'active' : i < STEP - 1 ? 'completed' : ''}`} />
            ))}
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={cardStep}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{ flex: 1, display: 'flex', flexDirection: 'column' }}
            >
              {cards[cardStep]}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </div>
  )
}
