import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, Smartphone, BookOpen, Brain, Sparkles, UtensilsCrossed, Dumbbell, Droplets, CheckSquare, Pill, BedDouble, Rocket } from 'lucide-react'

const STEP = 6
const TOTAL = 6

const USA_AGENDA = [
  { id: 'si_digital', label: 'Digital', desc: 'Google Calendar, apps, etc.', icon: Smartphone },
  { id: 'si_papel', label: 'En papel', desc: 'Agenda o cuaderno', icon: BookOpen },
  { id: 'no', label: 'No uso', desc: 'Llevo todo en la cabeza', icon: Brain },
  { id: 'quiero', label: 'Quiero empezar', desc: 'Me gustaría organizarme', icon: Sparkles },
]

const RECORDATORIOS = [
  { id: 'comidas', label: 'Comidas', icon: UtensilsCrossed },
  { id: 'ejercicio', label: 'Ejercicio', icon: Dumbbell },
  { id: 'hidratacion', label: 'Hidratación', icon: Droplets },
  { id: 'tareas', label: 'Tareas del día', icon: CheckSquare },
  { id: 'medicamentos', label: 'Medicamentos', icon: Pill },
  { id: 'descanso', label: 'Hora de dormir', icon: BedDouble },
]

const ANTICIPACION = [
  { id: '5min', label: '5 min antes' },
  { id: '10min', label: '10 min antes' },
  { id: '15min', label: '15 min antes' },
  { id: '30min', label: '30 min antes' },
]

const ESTRES = [
  { id: 'bajo', label: 'Bajo', emoji: '😌', color: '#10B981' },
  { id: 'moderado', label: 'Moderado', emoji: '😐', color: '#F59E0B' },
  { id: 'alto', label: 'Alto', emoji: '😤', color: '#EC4899' },
  { id: 'muy_alto', label: 'Muy alto', emoji: '🤯', color: '#EF4444' },
]

const variants = {
  enter: d => ({ opacity: 0, y: d * 40 }),
  center: { opacity: 1, y: 0 },
  exit: d => ({ opacity: 0, y: d * -40 }),
}

export default function Onboarding06Organizacion({ goNext, goBack }) {
  const [cardStep, setCardStep] = useState(0)
  const [direction, setDirection] = useState(1)

  const [usaAgenda, setUsaAgenda] = useState('')
  const [recordatorios, setRecordatorios] = useState([])
  const [anticipacion, setAnticipacion] = useState('')
  const [estres, setEstres] = useState('')
  const [horasSueno, setHorasSueno] = useState(7)

  const TOTAL_CARDS = 5

  const goCard = (n) => {
    setDirection(n > cardStep ? 1 : -1)
    setCardStep(n)
  }

  const handleBack = () => cardStep === 0 ? goBack() : goCard(cardStep - 1)

  const handleSelect = (setter, value, autoNext = false) => {
    setter(value)
    if (autoNext) setTimeout(() => goCard(cardStep + 1), 220)
  }

  const toggleRec = (id) => setRecordatorios(prev => prev.includes(id) ? prev.filter(r => r !== id) : [...prev, id])

  const suenoBadge = horasSueno >= 8 ? { label: 'Excelente', color: '#10B981' }
    : horasSueno >= 7 ? { label: 'Bien', color: '#10B981' }
    : horasSueno >= 6 ? { label: 'Mejorable', color: '#F59E0B' }
    : { label: 'Poco', color: '#EF4444' }

  const cards = [
    // Card 0: Agenda
    <div key="agenda" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 13, color: 'var(--purple-light)', fontWeight: 600, marginBottom: 6 }}>1 de {TOTAL_CARDS}</p>
        <h2 className="section-title">¿Usas agenda?</h2>
        <p className="section-subtitle">¿Organizas tus días de alguna manera?</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, marginTop: 24 }}>
          {USA_AGENDA.map(a => {
            const Icon = a.icon
            return (
              <div
                key={a.id}
                className={`option-card ${usaAgenda === a.id ? 'selected' : ''}`}
                onClick={() => handleSelect(setUsaAgenda, a.id, true)}
                style={{ flexDirection: 'column', alignItems: 'flex-start', padding: '16px', gap: 8 }}
              >
                <Icon size={22} color={usaAgenda === a.id ? '#A78BFA' : 'var(--text-muted)'} strokeWidth={1.6} />
                <p style={{ fontSize: 14, fontWeight: 700 }}>{a.label}</p>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.3 }}>{a.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>,

    // Card 1: Recordatorios
    <div key="recordatorios" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 13, color: 'var(--purple-light)', fontWeight: 600, marginBottom: 6 }}>2 de {TOTAL_CARDS}</p>
        <h2 className="section-title">¿Qué recordatorios quieres?</h2>
        <p className="section-subtitle">Puedes elegir varios.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, marginTop: 24 }}>
          {RECORDATORIOS.map(r => {
            const Icon = r.icon
            return (
              <div
                key={r.id}
                className={`option-card ${recordatorios.includes(r.id) ? 'selected' : ''}`}
                onClick={() => toggleRec(r.id)}
                style={{ gap: 10, padding: '14px' }}
              >
                <Icon size={18} color={recordatorios.includes(r.id) ? '#A78BFA' : 'var(--text-muted)'} strokeWidth={1.8} />
                <span style={{ fontSize: 13, fontWeight: 600 }}>{r.label}</span>
              </div>
            )
          })}
        </div>
      </div>
      <button
        className="btn-primary"
        disabled={recordatorios.length === 0}
        style={{ opacity: recordatorios.length > 0 ? 1 : 0.4, marginTop: 16 }}
        onClick={() => goCard(cardStep + 1)}
      >
        Siguiente →
      </button>
    </div>,

    // Card 2: Anticipación
    <div key="anticipacion" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 13, color: 'var(--purple-light)', fontWeight: 600, marginBottom: 6 }}>3 de {TOTAL_CARDS}</p>
        <h2 className="section-title">¿Con cuánta anticipación?</h2>
        <p className="section-subtitle">¿Cuándo quieres recibir los avisos?</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, marginTop: 28 }}>
          {ANTICIPACION.map(a => (
            <div
              key={a.id}
              className={`option-card ${anticipacion === a.id ? 'selected' : ''}`}
              onClick={() => handleSelect(setAnticipacion, a.id, true)}
              style={{ justifyContent: 'center', padding: '20px', textAlign: 'center' }}
            >
              <span style={{ fontSize: 15, fontWeight: 600 }}>{a.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>,

    // Card 3: Horas de sueño
    <div key="sueno" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 13, color: 'var(--purple-light)', fontWeight: 600, marginBottom: 6 }}>4 de {TOTAL_CARDS}</p>
        <h2 className="section-title">¿Cuánto duermes?</h2>
        <p className="section-subtitle">El descanso es parte de tu plan de bienestar.</p>
        <div style={{ textAlign: 'center', margin: '40px 0 32px' }}>
          <p style={{ fontSize: 72, fontWeight: 900, lineHeight: 1, color: suenoBadge.color }}>{horasSueno}</p>
          <p style={{ color: 'var(--text-muted)', fontSize: 14, marginTop: 4 }}>horas por noche</p>
          <span style={{
            display: 'inline-block', marginTop: 10,
            padding: '4px 14px', borderRadius: 12,
            background: `${suenoBadge.color}20`,
            color: suenoBadge.color, fontSize: 13, fontWeight: 600,
          }}>{suenoBadge.label}</span>
        </div>
        <input type="range" className="range-slider" min={4} max={10} value={horasSueno} onChange={e => setHorasSueno(+e.target.value)} />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-muted)', marginTop: 6 }}>
          <span>4 hrs</span><span>10 hrs</span>
        </div>
      </div>
      <button className="btn-primary" onClick={() => goCard(cardStep + 1)} style={{ marginTop: 16 }}>
        Siguiente →
      </button>
    </div>,

    // Card 4: Estrés (último)
    <div key="estres" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 13, color: 'var(--purple-light)', fontWeight: 600, marginBottom: 6 }}>5 de {TOTAL_CARDS}</p>
        <h2 className="section-title">Nivel de estrés habitual</h2>
        <p className="section-subtitle">El último dato. Honestidad total.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12, marginTop: 28 }}>
          {ESTRES.map(e => (
            <div
              key={e.id}
              className={`option-card ${estres === e.id ? 'selected' : ''}`}
              onClick={() => handleSelect(setEstres, e.id)}
              style={{
                flexDirection: 'column', alignItems: 'center', padding: '24px 12px', gap: 8, textAlign: 'center',
                borderColor: estres === e.id ? `${e.color}80` : undefined,
                background: estres === e.id ? `${e.color}15` : undefined,
              }}
            >
              <span style={{ fontSize: 36 }}>{e.emoji}</span>
              <span style={{ fontSize: 14, fontWeight: 700, color: estres === e.id ? e.color : undefined }}>{e.label}</span>
            </div>
          ))}
        </div>
      </div>
      <motion.button
        className="btn-primary"
        disabled={!estres}
        style={{ opacity: estres ? 1 : 0.4, marginTop: 16, fontSize: 16, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => goNext({ usaAgenda, recordatorios, anticipacion, estres, horasSueno })}
      >
        <Rocket size={18} strokeWidth={2} />
        Generar mi plan personalizado
      </motion.button>
      <p style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center', marginTop: 10, lineHeight: 1.6 }}>
        Ritmo analizará tu perfil y creará tu guía diaria adaptada 100% a ti.
      </p>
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
