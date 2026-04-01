import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, User, Activity } from 'lucide-react'

const STEP = 1
const TOTAL = 6

const GENEROS = [
  { id: 'masculino', label: 'Masculino' },
  { id: 'femenino', label: 'Femenino' },
  { id: 'otro', label: 'Prefiero no decir' },
]

const CONDICIONES = ['Diabetes', 'Hipertensión', 'Lesión muscular', 'Lesión articular', 'Asma', 'Ninguna']
const RESTRICCIONES = ['Sin gluten', 'Sin lactosa', 'Vegetariano', 'Vegano', 'Sin mariscos', 'Sin nueces', 'Ninguna']

const variants = {
  enter: d => ({ opacity: 0, y: d * 40 }),
  center: { opacity: 1, y: 0 },
  exit: d => ({ opacity: 0, y: d * -40 }),
}

export default function Onboarding01Perfil({ goNext, goBack }) {
  const [cardStep, setCardStep] = useState(0)
  const [direction, setDirection] = useState(1)

  const [nombre, setNombre] = useState('')
  const [genero, setGenero] = useState('')
  const [edad, setEdad] = useState(25)
  const [peso, setPeso] = useState(70)
  const [estatura, setEstatura] = useState(170)
  const [condiciones, setCondiciones] = useState([])
  const [restricciones, setRestricciones] = useState([])

  const TOTAL_CARDS = 6

  const goCard = (n) => {
    setDirection(n > cardStep ? 1 : -1)
    setCardStep(n)
  }

  const nextCard = () => goCard(cardStep + 1)
  const prevCard = () => goCard(cardStep - 1)

  const handleBack = () => cardStep === 0 ? goBack() : prevCard()

  const toggleItem = (arr, setArr, item) => {
    if (item === 'Ninguna') { setArr(['Ninguna']); return }
    const next = arr.filter(i => i !== 'Ninguna')
    setArr(next.includes(item) ? next.filter(i => i !== item) : [...next, item])
  }

  const handleSelect = (setter, value, autoNext = false) => {
    setter(value)
    if (autoNext) setTimeout(nextCard, 220)
  }

  const imc = (peso / ((estatura / 100) ** 2)).toFixed(1)
  const imcLabel = imc < 18.5 ? 'Bajo peso' : imc < 25 ? 'Normal' : imc < 30 ? 'Sobrepeso' : 'Obesidad'
  const imcColor = imc < 18.5 ? '#F59E0B' : imc < 25 ? '#10B981' : imc < 30 ? '#F59E0B' : '#EF4444'

  const cards = [
    // Card 0: Nombre
    <div key="nombre" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 13, color: 'var(--purple-light)', fontWeight: 600, marginBottom: 6 }}>1 de {TOTAL_CARDS}</p>
        <h2 className="section-title">¿Cómo te llamas?</h2>
        <p className="section-subtitle">Así personalizamos tu experiencia.</p>
        <div style={{ marginTop: 28 }}>
          <input
            className="input-field"
            placeholder="Tu nombre"
            value={nombre}
            onChange={e => setNombre(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && nombre.trim() && nextCard()}
            autoFocus
            style={{ fontSize: 18, padding: '16px 18px' }}
          />
        </div>
      </div>
      <button
        className="btn-primary"
        disabled={!nombre.trim()}
        style={{ opacity: nombre.trim() ? 1 : 0.4 }}
        onClick={nextCard}
      >Siguiente →</button>
    </div>,

    // Card 1: Género
    <div key="genero" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 13, color: 'var(--purple-light)', fontWeight: 600, marginBottom: 6 }}>2 de {TOTAL_CARDS}</p>
        <h2 className="section-title">Tu género</h2>
        <p className="section-subtitle">Lo usamos para calcular tus requerimientos nutricionales.</p>
        <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {GENEROS.map(g => (
            <div
              key={g.id}
              className={`option-card ${genero === g.id ? 'selected' : ''}`}
              onClick={() => handleSelect(setGenero, g.id, true)}
              style={{ padding: '18px 20px' }}
            >
              <div className="option-icon" style={{ background: genero === g.id ? 'rgba(139,92,246,0.15)' : 'var(--bg-card-hover)' }}>
                <User size={18} color={genero === g.id ? '#A78BFA' : 'var(--text-muted)'} strokeWidth={1.8} />
              </div>
              <span style={{ fontWeight: 500, fontSize: 15 }}>{g.label}</span>
              {genero === g.id && (
                <div style={{ marginLeft: 'auto', width: 20, height: 20, borderRadius: '50%', background: 'var(--gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11 }}>✓</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>,

    // Card 2: Edad
    <div key="edad" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 13, color: 'var(--purple-light)', fontWeight: 600, marginBottom: 6 }}>3 de {TOTAL_CARDS}</p>
        <h2 className="section-title">¿Cuántos años tienes?</h2>
        <p className="section-subtitle">La edad afecta tus necesidades calóricas y de descanso.</p>
        <div style={{ textAlign: 'center', margin: '40px 0 32px' }}>
          <p style={{ fontSize: 72, fontWeight: 900, lineHeight: 1 }} className="gradient-text">{edad}</p>
          <p style={{ color: 'var(--text-muted)', fontSize: 14, marginTop: 4 }}>años</p>
        </div>
        <input type="range" className="range-slider" min={12} max={80} value={edad} onChange={e => setEdad(+e.target.value)} />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-muted)', marginTop: 6 }}>
          <span>12</span><span>80</span>
        </div>
      </div>
      <button className="btn-primary" onClick={nextCard}>Siguiente →</button>
    </div>,

    // Card 3: Peso + Estatura
    <div key="medidas" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 13, color: 'var(--purple-light)', fontWeight: 600, marginBottom: 6 }}>4 de {TOTAL_CARDS}</p>
        <h2 className="section-title">Tus medidas</h2>
        <p className="section-subtitle">Para calcular tu IMC y plan calórico.</p>
        <div style={{ marginTop: 24 }}>
          <div className="input-group">
            <label className="input-label">Peso actual</label>
            <span className="range-value">{peso}</span>
            <span className="range-unit">kg</span>
            <input type="range" className="range-slider" min={40} max={180} value={peso} onChange={e => setPeso(+e.target.value)} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
              <span>40 kg</span><span>180 kg</span>
            </div>
          </div>
          <div className="input-group">
            <label className="input-label">Estatura</label>
            <span className="range-value">{estatura}</span>
            <span className="range-unit">cm</span>
            <input type="range" className="range-slider" min={140} max={220} value={estatura} onChange={e => setEstatura(+e.target.value)} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
              <span>140 cm</span><span>220 cm</span>
            </div>
          </div>
          <div style={{ padding: '14px 16px', background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.2)', borderRadius: 14, display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: `${imcColor}20`, border: `1px solid ${imcColor}40`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Activity size={20} color={imcColor} strokeWidth={1.8} />
            </div>
            <div>
              <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>IMC estimado</p>
              <p style={{ fontSize: 20, fontWeight: 800, color: imcColor }}>{imc} <span style={{ fontSize: 12, fontWeight: 500 }}>{imcLabel}</span></p>
            </div>
          </div>
        </div>
      </div>
      <button className="btn-primary" onClick={nextCard}>Siguiente →</button>
    </div>,

    // Card 4: Condiciones de salud
    <div key="condiciones" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 13, color: 'var(--purple-light)', fontWeight: 600, marginBottom: 6 }}>5 de {TOTAL_CARDS}</p>
        <h2 className="section-title">¿Alguna condición de salud?</h2>
        <p className="section-subtitle">Opcional. Adaptamos tu plan para que sea seguro.</p>
        <div className="chips-container" style={{ marginTop: 24 }}>
          {CONDICIONES.map(c => (
            <span key={c} className={`chip ${condiciones.includes(c) ? 'selected' : ''}`} onClick={() => toggleItem(condiciones, setCondiciones, c)}>
              {c}
            </span>
          ))}
        </div>
      </div>
      <button className="btn-primary" onClick={nextCard}>
        {condiciones.length === 0 ? 'Saltar →' : 'Siguiente →'}
      </button>
    </div>,

    // Card 5: Restricciones alimentarias
    <div key="restricciones" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 13, color: 'var(--purple-light)', fontWeight: 600, marginBottom: 6 }}>6 de {TOTAL_CARDS}</p>
        <h2 className="section-title">Restricciones alimentarias</h2>
        <p className="section-subtitle">Opcional. Tu plan de comidas las respetará.</p>
        <div className="chips-container" style={{ marginTop: 24 }}>
          {RESTRICCIONES.map(r => (
            <span key={r} className={`chip ${restricciones.includes(r) ? 'selected' : ''}`} onClick={() => toggleItem(restricciones, setRestricciones, r)}>
              {r}
            </span>
          ))}
        </div>
      </div>
      <button
        className="btn-primary"
        onClick={() => goNext({ nombre, edad, genero, peso, estatura, condiciones, restricciones })}
      >
        Continuar →
      </button>
    </div>,
  ]

  return (
    <div className="screen">
      <div className="orb orb-purple" />
      <div style={{ position: 'relative', zIndex: 1, flex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* Back + Progress */}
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

        {/* Card */}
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
