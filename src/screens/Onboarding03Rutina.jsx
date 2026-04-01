import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, Building2, Home, BookOpen, Hammer, Sparkles, RefreshCw } from 'lucide-react'

const STEP = 3
const TOTAL = 6

const HORAS_DESPERTAR = ['5:00','5:30','6:00','6:30','7:00','7:30','8:00','8:30','9:00','9:30','10:00','10:30','11:00']
const HORAS_DORMIR = ['20:00','20:30','21:00','21:30','22:00','22:30','23:00','23:30','00:00','00:30','1:00']

const TIPO_DIA = [
  { id: 'oficina', label: 'Oficina', icon: Building2 },
  { id: 'remoto', label: 'Remoto / Casa', icon: Home },
  { id: 'estudio', label: 'Estudiante', icon: BookOpen },
  { id: 'fisico', label: 'Trabajo físico', icon: Hammer },
  { id: 'casa', label: 'Dueño/a de hogar', icon: Sparkles },
  { id: 'mixto', label: 'Mixto / Variable', icon: RefreshCw },
]

const HORAS_LIBRES = [
  { id: 'menos1', label: 'Menos de 1 hr' },
  { id: '1a2', label: '1 a 2 hrs' },
  { id: '2a4', label: '2 a 4 hrs' },
  { id: 'mas4', label: 'Más de 4 hrs' },
]

const variants = {
  enter: d => ({ opacity: 0, y: d * 40 }),
  center: { opacity: 1, y: 0 },
  exit: d => ({ opacity: 0, y: d * -40 }),
}

function TimeRow({ horas, value, onChange }) {
  return (
    <div style={{ overflowX: 'auto', paddingBottom: 4 }}>
      <div style={{ display: 'flex', gap: 8, width: 'max-content' }}>
        {horas.map(h => (
          <button
            key={h}
            className={`time-btn ${value === h ? 'selected' : ''}`}
            onClick={() => onChange(h)}
            style={{ flexShrink: 0, minWidth: 64 }}
          >{h}</button>
        ))}
      </div>
    </div>
  )
}

export default function Onboarding03Rutina({ goNext, goBack }) {
  const [cardStep, setCardStep] = useState(0)
  const [direction, setDirection] = useState(1)

  const [despertar, setDespertar] = useState('')
  const [dormir, setDormir] = useState('')
  const [tipoDia, setTipoDia] = useState('')
  const [entradaTrabajo, setEntradaTrabajo] = useState('')
  const [salidaTrabajo, setSalidaTrabajo] = useState('')
  const [horasLibres, setHorasLibres] = useState('')

  const showHorarioCard = tipoDia && tipoDia !== 'casa'
  const TOTAL_CARDS = showHorarioCard ? 5 : 4

  const goCard = (n) => {
    setDirection(n > cardStep ? 1 : -1)
    setCardStep(n)
  }

  const handleBack = () => cardStep === 0 ? goBack() : goCard(cardStep - 1)

  const handleSelect = (setter, value, autoNext = false) => {
    setter(value)
    if (autoNext) setTimeout(() => goCard(cardStep + 1), 220)
  }

  // Dynamic card indices when horario card is shown
  const cardIndex = (base) => (showHorarioCard && base >= 3) ? base : (base > 3 ? base - 1 : base)

  const allCards = [
    // 0: Hora despertar
    <div key="despertar" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 13, color: 'var(--purple-light)', fontWeight: 600, marginBottom: 6 }}>1 de {TOTAL_CARDS}</p>
        <h2 className="section-title">¿A qué hora te despiertas?</h2>
        <p className="section-subtitle">Organizamos tus comidas y rutinas desde aquí.</p>
        <div style={{ marginTop: 28 }}>
          <TimeRow horas={HORAS_DESPERTAR} value={despertar} onChange={v => handleSelect(setDespertar, v, true)} />
        </div>
      </div>
    </div>,

    // 1: Hora dormir
    <div key="dormir" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 13, color: 'var(--purple-light)', fontWeight: 600, marginBottom: 6 }}>2 de {TOTAL_CARDS}</p>
        <h2 className="section-title">¿A qué hora te acuestas?</h2>
        <p className="section-subtitle">El sueño es parte clave de tu plan.</p>
        <div style={{ marginTop: 28 }}>
          <TimeRow horas={HORAS_DORMIR} value={dormir} onChange={v => handleSelect(setDormir, v, true)} />
        </div>
      </div>
    </div>,

    // 2: Tipo de día
    <div key="tipoDia" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 13, color: 'var(--purple-light)', fontWeight: 600, marginBottom: 6 }}>3 de {TOTAL_CARDS}</p>
        <h2 className="section-title">¿Cómo es tu día?</h2>
        <p className="section-subtitle">Adaptamos el plan a tu tipo de jornada.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, marginTop: 24 }}>
          {TIPO_DIA.map(t => {
            const Icon = t.icon
            return (
              <div
                key={t.id}
                className={`option-card ${tipoDia === t.id ? 'selected' : ''}`}
                onClick={() => handleSelect(setTipoDia, t.id, true)}
                style={{ flexDirection: 'column', alignItems: 'flex-start', padding: '16px', gap: 10 }}
              >
                <div style={{ width: 36, height: 36, borderRadius: 10, background: tipoDia === t.id ? 'rgba(139,92,246,0.15)' : 'var(--bg-card-hover)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={18} color={tipoDia === t.id ? '#A78BFA' : 'var(--text-muted)'} strokeWidth={1.8} />
                </div>
                <span style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.3 }}>{t.label}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>,

    // 3: Horario trabajo (condicional)
    ...(showHorarioCard ? [
      <div key="horario" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1 }}>
          <p style={{ fontSize: 13, color: 'var(--purple-light)', fontWeight: 600, marginBottom: 6 }}>4 de {TOTAL_CARDS}</p>
          <h2 className="section-title">Horario de trabajo</h2>
          <p className="section-subtitle">¿A qué hora entras y sales?</p>
          <div style={{ display: 'flex', gap: 14, marginTop: 28 }}>
            <div className="input-group" style={{ flex: 1, marginBottom: 0 }}>
              <label className="input-label">Entrada</label>
              <input className="input-field" type="time" value={entradaTrabajo} onChange={e => setEntradaTrabajo(e.target.value)} style={{ colorScheme: 'dark' }} />
            </div>
            <div className="input-group" style={{ flex: 1, marginBottom: 0 }}>
              <label className="input-label">Salida</label>
              <input className="input-field" type="time" value={salidaTrabajo} onChange={e => setSalidaTrabajo(e.target.value)} style={{ colorScheme: 'dark' }} />
            </div>
          </div>
        </div>
        <button className="btn-primary" onClick={() => goCard(cardStep + 1)} style={{ marginTop: 16 }}>
          Siguiente →
        </button>
      </div>
    ] : []),

    // Último: Horas libres
    <div key="horasLibres" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 13, color: 'var(--purple-light)', fontWeight: 600, marginBottom: 6 }}>{TOTAL_CARDS} de {TOTAL_CARDS}</p>
        <h2 className="section-title">Tiempo libre al día</h2>
        <p className="section-subtitle">¿Cuánto tiempo tienes para ti?</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, marginTop: 24 }}>
          {HORAS_LIBRES.map(h => (
            <div
              key={h.id}
              className={`option-card ${horasLibres === h.id ? 'selected' : ''}`}
              onClick={() => handleSelect(setHorasLibres, h.id)}
              style={{ justifyContent: 'center', padding: '20px 12px', textAlign: 'center' }}
            >
              <span style={{ fontSize: 15, fontWeight: 600 }}>{h.label}</span>
            </div>
          ))}
        </div>
      </div>
      <button
        className="btn-primary"
        disabled={!horasLibres}
        style={{ opacity: horasLibres ? 1 : 0.4, marginTop: 16 }}
        onClick={() => goNext({ despertar, dormir, tipoDia, entradaTrabajo, salidaTrabajo, horasLibres })}
      >
        Continuar →
      </button>
    </div>,
  ]

  return (
    <div className="screen">
      <div className="orb orb-cyan" />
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
              {allCards[cardStep]}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </div>
  )
}
