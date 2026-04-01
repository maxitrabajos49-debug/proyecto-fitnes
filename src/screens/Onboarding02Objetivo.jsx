import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, Scale, Dumbbell, Zap, Star, Leaf } from 'lucide-react'

const STEP = 2
const TOTAL = 6

const OBJETIVOS = [
  { id: 'bajar_peso', label: 'Bajar de peso', desc: 'Quiero reducir mi peso corporal', icon: Scale, color: '#EC4899' },
  { id: 'ganar_musculo', label: 'Ganar músculo', desc: 'Quiero aumentar mi masa muscular', icon: Dumbbell, color: '#8B5CF6' },
  { id: 'mantener', label: 'Mantenerme', desc: 'Estoy bien y quiero mantener mis hábitos', icon: Zap, color: '#06B6D4' },
  { id: 'energia', label: 'Más energía', desc: 'Quiero sentirme mejor y con más vitalidad', icon: Star, color: '#F59E0B' },
  { id: 'bienestar', label: 'Bienestar general', desc: 'Mejorar mi calidad de vida en general', icon: Leaf, color: '#10B981' },
]

const PLAZOS = [
  { id: '1mes', label: '1 mes' },
  { id: '3meses', label: '3 meses' },
  { id: '6meses', label: '6 meses' },
  { id: 'sin_plazo', label: 'Sin plazo' },
]

const NIVELES = [
  { id: 'sedentario', label: 'Sedentario', desc: 'Casi no me muevo durante el día' },
  { id: 'leve', label: 'Levemente activo', desc: 'Camino un poco, actividad ocasional' },
  { id: 'moderado', label: 'Moderadamente activo', desc: 'Ejercicio 2–3 veces por semana' },
  { id: 'activo', label: 'Muy activo', desc: 'Entreno frecuente o trabajo físico' },
]

const variants = {
  enter: d => ({ opacity: 0, y: d * 40 }),
  center: { opacity: 1, y: 0 },
  exit: d => ({ opacity: 0, y: d * -40 }),
}

export default function Onboarding02Objetivo({ goNext, goBack }) {
  const [cardStep, setCardStep] = useState(0)
  const [direction, setDirection] = useState(1)

  const [objetivo, setObjetivo] = useState('')
  const [plazo, setPlazo] = useState('')
  const [nivel, setNivel] = useState('')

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

  const cards = [
    // Card 0: Objetivo principal
    <div key="objetivo" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1, overflowY: 'auto' }}>
        <p style={{ fontSize: 13, color: 'var(--purple-light)', fontWeight: 600, marginBottom: 6 }}>1 de {TOTAL_CARDS}</p>
        <h2 className="section-title">¿Cuál es tu objetivo?</h2>
        <p className="section-subtitle">Sé honesto/a, esto es solo para ti.</p>
        <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {OBJETIVOS.map(o => {
            const Icon = o.icon
            return (
              <div
                key={o.id}
                className={`option-card ${objetivo === o.id ? 'selected' : ''}`}
                onClick={() => handleSelect(setObjetivo, o.id, true)}
              >
                <div className="option-icon" style={{ background: objetivo === o.id ? `${o.color}20` : 'var(--bg-card-hover)' }}>
                  <Icon size={20} color={objetivo === o.id ? o.color : 'var(--text-muted)'} strokeWidth={1.8} />
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 600, fontSize: 15 }}>{o.label}</p>
                  <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{o.desc}</p>
                </div>
                {objetivo === o.id && (
                  <div style={{ width: 20, height: 20, borderRadius: '50%', background: 'var(--gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, flexShrink: 0 }}>✓</div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>,

    // Card 1: Plazo
    <div key="plazo" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 13, color: 'var(--purple-light)', fontWeight: 600, marginBottom: 6 }}>2 de {TOTAL_CARDS}</p>
        <h2 className="section-title">¿En cuánto tiempo?</h2>
        <p className="section-subtitle">¿Cuándo quieres empezar a ver resultados?</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12, marginTop: 28 }}>
          {PLAZOS.map(p => (
            <div
              key={p.id}
              className={`option-card ${plazo === p.id ? 'selected' : ''}`}
              onClick={() => handleSelect(setPlazo, p.id, true)}
              style={{ flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '28px 12px', gap: 8, textAlign: 'center' }}
            >
              <span style={{ fontSize: 17, fontWeight: 700 }}>{p.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>,

    // Card 2: Nivel de actividad
    <div key="nivel" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 13, color: 'var(--purple-light)', fontWeight: 600, marginBottom: 6 }}>3 de {TOTAL_CARDS}</p>
        <h2 className="section-title">Nivel de actividad</h2>
        <p className="section-subtitle">¿Cómo eres actualmente? Sin presión.</p>
        <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {NIVELES.map(n => (
            <div
              key={n.id}
              className={`option-card ${nivel === n.id ? 'selected' : ''}`}
              onClick={() => handleSelect(setNivel, n.id)}
            >
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: 600, fontSize: 15 }}>{n.label}</p>
                <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{n.desc}</p>
              </div>
              {nivel === n.id && (
                <div style={{ width: 20, height: 20, borderRadius: '50%', background: 'var(--gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, flexShrink: 0 }}>✓</div>
              )}
            </div>
          ))}
        </div>
      </div>
      <button
        className="btn-primary"
        disabled={!nivel}
        style={{ opacity: nivel ? 1 : 0.4, marginTop: 16 }}
        onClick={() => goNext({ objetivo, plazo, nivel })}
      >
        Continuar →
      </button>
    </div>,
  ]

  return (
    <div className="screen">
      <div className="orb orb-purple" />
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
