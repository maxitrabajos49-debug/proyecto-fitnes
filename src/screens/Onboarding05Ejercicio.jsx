import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, Home, Dumbbell, Leaf, RefreshCw, Sunrise, Sun, Moon, Shuffle, Zap, Flame, Trophy, CheckCircle, PlusCircle } from 'lucide-react'

const STEP = 5
const TOTAL = 6

const DIAS_SEMANA = [
  { id: '1', label: '1 día' },
  { id: '2', label: '2 días' },
  { id: '3', label: '3 días' },
  { id: '4', label: '4 días' },
  { id: '5', label: '5 días' },
  { id: '6+', label: '6+ días' },
]

const DURACION = [
  { id: '20min', label: '20 min', icon: Zap, color: '#06B6D4' },
  { id: '30min', label: '30 min', icon: Flame, color: '#F59E0B' },
  { id: '45min', label: '45 min', icon: Dumbbell, color: '#8B5CF6' },
  { id: '60min+', label: '60+ min', icon: Trophy, color: '#10B981' },
]

const LUGAR = [
  { id: 'casa', label: 'En casa', desc: 'Sin equipamiento o mínimo', icon: Home },
  { id: 'gym', label: 'Gimnasio', desc: 'Con acceso a máquinas', icon: Dumbbell },
  { id: 'exterior', label: 'Al aire libre', desc: 'Parques, calles, etc.', icon: Leaf },
  { id: 'mixto', label: 'Mixto', desc: 'Combino distintos lugares', icon: RefreshCw },
]

const TURNO = [
  { id: 'manana', label: 'Mañana', desc: 'Antes del mediodía', icon: Sunrise },
  { id: 'tarde', label: 'Tarde', desc: '12:00 – 18:00', icon: Sun },
  { id: 'noche', label: 'Noche', desc: 'Después de las 18:00', icon: Moon },
  { id: 'variable', label: 'Variable', desc: 'Depende del día', icon: Shuffle },
]

const TIPOS_EJERCICIO = ['Cardio', 'Fuerza', 'Yoga / Pilates', 'Deporte grupal', 'Funcional / HIIT', 'Caminata']

const variants = {
  enter: d => ({ opacity: 0, y: d * 40 }),
  center: { opacity: 1, y: 0 },
  exit: d => ({ opacity: 0, y: d * -40 }),
}

export default function Onboarding05Ejercicio({ goNext, goBack }) {
  const [cardStep, setCardStep] = useState(0)
  const [direction, setDirection] = useState(1)

  const [entrenaActual, setEntrenaActual] = useState(null)
  const [diasSemana, setDiasSemana] = useState('')
  const [duracion, setDuracion] = useState('')
  const [lugar, setLugar] = useState('')
  const [turno, setTurno] = useState('')
  const [tiposEjercicio, setTiposEjercicio] = useState([])

  const TOTAL_CARDS = 6

  const goCard = (n) => {
    setDirection(n > cardStep ? 1 : -1)
    setCardStep(n)
  }

  const handleBack = () => cardStep === 0 ? goBack() : goCard(cardStep - 1)

  const handleSelect = (setter, value, autoNext = false) => {
    setter(value)
    if (autoNext) setTimeout(() => goCard(cardStep + 1), 220)
  }

  const toggleTipo = (t) => setTiposEjercicio(prev => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t])

  const cards = [
    // Card 0: ¿Entrenas actualmente?
    <div key="entrena" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 13, color: 'var(--purple-light)', fontWeight: 600, marginBottom: 6 }}>1 de {TOTAL_CARDS}</p>
        <h2 className="section-title">¿Entrenas actualmente?</h2>
        <p className="section-subtitle">Sin juicios. Tu honestidad mejora el plan.</p>
        <div style={{ display: 'flex', gap: 14, marginTop: 32 }}>
          {[
            { v: true, l: 'Sí, entreno', icon: CheckCircle, color: '#10B981' },
            { v: false, l: 'Voy a empezar', icon: PlusCircle, color: '#8B5CF6' },
          ].map(opt => {
            const Icon = opt.icon
            return (
              <div
                key={String(opt.v)}
                className={`option-card ${entrenaActual === opt.v ? 'selected' : ''}`}
                onClick={() => handleSelect(setEntrenaActual, opt.v, true)}
                style={{ flex: 1, flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '32px 12px', gap: 12, textAlign: 'center' }}
              >
                <Icon size={32} color={entrenaActual === opt.v ? opt.color : 'var(--text-muted)'} strokeWidth={1.6} />
                <span style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.3 }}>{opt.l}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>,

    // Card 1: Días semana
    <div key="dias" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 13, color: 'var(--purple-light)', fontWeight: 600, marginBottom: 6 }}>2 de {TOTAL_CARDS}</p>
        <h2 className="section-title">¿Cuántos días a la semana?</h2>
        <p className="section-subtitle">¿Cuántos días puedes dedicar a entrenar?</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginTop: 28 }}>
          {DIAS_SEMANA.map(d => (
            <div
              key={d.id}
              className={`option-card ${diasSemana === d.id ? 'selected' : ''}`}
              onClick={() => handleSelect(setDiasSemana, d.id, true)}
              style={{ justifyContent: 'center', padding: '20px 12px', textAlign: 'center' }}
            >
              <span style={{ fontSize: 15, fontWeight: 700 }}>{d.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>,

    // Card 2: Duración
    <div key="duracion" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 13, color: 'var(--purple-light)', fontWeight: 600, marginBottom: 6 }}>3 de {TOTAL_CARDS}</p>
        <h2 className="section-title">¿Cuánto tiempo por sesión?</h2>
        <p className="section-subtitle">El tiempo real que puedes dedicar.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12, marginTop: 28 }}>
          {DURACION.map(d => {
            const Icon = d.icon
            return (
              <div
                key={d.id}
                className={`option-card ${duracion === d.id ? 'selected' : ''}`}
                onClick={() => handleSelect(setDuracion, d.id, true)}
                style={{ flexDirection: 'column', alignItems: 'center', padding: '28px 12px', gap: 10, textAlign: 'center' }}
              >
                <Icon size={28} color={duracion === d.id ? d.color : 'var(--text-muted)'} strokeWidth={1.6} />
                <span style={{ fontSize: 16, fontWeight: 700 }}>{d.label}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>,

    // Card 3: Lugar
    <div key="lugar" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 13, color: 'var(--purple-light)', fontWeight: 600, marginBottom: 6 }}>4 de {TOTAL_CARDS}</p>
        <h2 className="section-title">¿Dónde entrenas?</h2>
        <p className="section-subtitle">Adaptamos los ejercicios a tu espacio.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, marginTop: 24 }}>
          {LUGAR.map(l => {
            const Icon = l.icon
            return (
              <div
                key={l.id}
                className={`option-card ${lugar === l.id ? 'selected' : ''}`}
                onClick={() => handleSelect(setLugar, l.id, true)}
                style={{ flexDirection: 'column', alignItems: 'flex-start', padding: '16px', gap: 8 }}
              >
                <Icon size={22} color={lugar === l.id ? '#A78BFA' : 'var(--text-muted)'} strokeWidth={1.6} />
                <p style={{ fontSize: 14, fontWeight: 700 }}>{l.label}</p>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.3 }}>{l.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>,

    // Card 4: Turno
    <div key="turno" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 13, color: 'var(--purple-light)', fontWeight: 600, marginBottom: 6 }}>5 de {TOTAL_CARDS}</p>
        <h2 className="section-title">¿Cuándo prefieres entrenar?</h2>
        <p className="section-subtitle">Acomodamos la rutina a tu horario.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, marginTop: 24 }}>
          {TURNO.map(t => {
            const Icon = t.icon
            return (
              <div
                key={t.id}
                className={`option-card ${turno === t.id ? 'selected' : ''}`}
                onClick={() => handleSelect(setTurno, t.id, true)}
                style={{ flexDirection: 'column', alignItems: 'flex-start', padding: '16px', gap: 6 }}
              >
                <Icon size={22} color={turno === t.id ? '#A78BFA' : 'var(--text-muted)'} strokeWidth={1.6} />
                <p style={{ fontSize: 14, fontWeight: 700 }}>{t.label}</p>
                <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>{t.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>,

    // Card 5: Tipos (opcional)
    <div key="tipos" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 13, color: 'var(--purple-light)', fontWeight: 600, marginBottom: 6 }}>6 de {TOTAL_CARDS}</p>
        <h2 className="section-title">¿Qué tipo de ejercicio te gusta?</h2>
        <p className="section-subtitle" style={{ marginBottom: 24 }}>Opcional. Puedes elegir varios.</p>
        <div className="chips-container">
          {TIPOS_EJERCICIO.map(t => (
            <span key={t} className={`chip ${tiposEjercicio.includes(t) ? 'selected' : ''}`} onClick={() => toggleTipo(t)}>
              {t}
            </span>
          ))}
        </div>
      </div>
      <button
        className="btn-primary"
        style={{ marginTop: 16 }}
        onClick={() => goNext({ entrenaActual, diasSemana, duracion, lugar, turno, tiposEjercicio })}
      >
        Continuar →
      </button>
    </div>,
  ]

  return (
    <div className="screen">
      <div className="orb orb-cyan" style={{ opacity: 0.7 }} />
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
