import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Home, UtensilsCrossed, Dumbbell, CalendarDays, User } from 'lucide-react'

const NAV_ITEMS = [
  { id: 'home', icon: Home, label: 'Inicio' },
  { id: 'comidas', icon: UtensilsCrossed, label: 'Comidas' },
  { id: 'ejercicio', icon: Dumbbell, label: 'Entreno' },
  { id: 'agenda', icon: CalendarDays, label: 'Agenda' },
  { id: 'perfil', icon: User, label: 'Perfil' },
]

const COMIDAS_HOY = [
  { hora: '7:30', nombre: 'Desayuno', desc: 'Avena con fruta + café', cal: 380, estado: 'completado', icon: '🥣' },
  { hora: '10:30', nombre: 'Media mañana', desc: 'Yogur griego + nueces', cal: 180, estado: 'completado', icon: '🥜' },
  { hora: '13:00', nombre: 'Almuerzo', desc: 'Pechuga a la plancha + ensalada', cal: 520, estado: 'pendiente', icon: '🍗' },
  { hora: '19:00', nombre: 'Once', desc: 'Pan integral + palta', cal: 290, estado: 'pendiente', icon: '🥑' },
  { hora: '21:00', nombre: 'Cena', desc: 'Sopa de verduras + huevo', cal: 310, estado: 'pendiente', icon: '🥣' },
]

const EJERCICIO_HOY = [
  { nombre: 'Calentamiento', detalle: '5 min cardio suave', completado: true },
  { nombre: 'Sentadillas', detalle: '4 series × 12 reps', completado: true },
  { nombre: 'Press banca', detalle: '3 series × 10 reps', completado: false },
  { nombre: 'Plancha', detalle: '3 series × 45 seg', completado: false },
  { nombre: 'Cardio final', detalle: '10 min moderado', completado: false },
]

const TAREAS_HOY = [
  { texto: 'Reunión equipo 10:00', completada: true, tipo: 'trabajo' },
  { texto: 'Entregar informe proyecto', completada: false, tipo: 'trabajo' },
  { texto: 'Llamar al médico', completada: false, tipo: 'personal' },
  { texto: 'Comprar verduras', completada: false, tipo: 'personal' },
]

function HomeTab({ userData }) {
  const nombre = userData?.nombre || 'Usuario'
  const caloriasTotales = COMIDAS_HOY.reduce((a, c) => a + c.cal, 0)
  const caloriasConsumidas = COMIDAS_HOY.filter(c => c.estado === 'completado').reduce((a, c) => a + c.cal, 0)
  const ejerciciosCompletos = EJERCICIO_HOY.filter(e => e.completado).length
  const tareasCompletas = TAREAS_HOY.filter(t => t.completada).length
  const hora = new Date().getHours()
  const saludo = hora < 12 ? 'Buenos días' : hora < 19 ? 'Buenas tardes' : 'Buenas noches'

  return (
    <div style={{ paddingBottom: 100 }}>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 4 }}>
              {saludo} ☀️
            </p>
            <h2 style={{ fontSize: 24, fontWeight: 800 }}>
              Hola, <span className="gradient-text">{nombre}</span>
            </h2>
          </div>
          <div style={{
            width: 44, height: 44, borderRadius: 14,
            background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20, boxShadow: '0 4px 15px rgba(139,92,246,0.3)',
          }}>
            {nombre.charAt(0).toUpperCase()}
          </div>
        </div>
      </div>

      {/* Resumen del día */}
      <div style={{ marginBottom: 24 }}>
        <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.8 }}>
          Resumen de hoy
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {[
            { label: 'Calorías', value: `${caloriasConsumidas}/${caloriasTotales}`, unit: 'kcal', icon: '🔥', color: '#EC4899' },
            { label: 'Entreno', value: `${ejerciciosCompletos}/${EJERCICIO_HOY.length}`, unit: 'ejerc.', icon: '💪', color: '#8B5CF6' },
            { label: 'Tareas', value: `${tareasCompletas}/${TAREAS_HOY.length}`, unit: 'listas', icon: '✅', color: '#10B981' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              style={{
                padding: '14px 12px',
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 16,
                textAlign: 'center',
              }}
            >
              <span style={{ fontSize: 22 }}>{stat.icon}</span>
              <p style={{ fontSize: 18, fontWeight: 800, marginTop: 6, color: stat.color }}>{stat.value}</p>
              <p style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>{stat.unit}</p>
              <p style={{ fontSize: 10, color: 'var(--text-secondary)', marginTop: 1 }}>{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Próxima comida */}
      {(() => {
        const proxima = COMIDAS_HOY.find(c => c.estado === 'pendiente')
        return proxima ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            style={{
              padding: '16px',
              background: 'linear-gradient(135deg, rgba(139,92,246,0.1), rgba(6,182,212,0.08))',
              border: '1px solid rgba(139,92,246,0.2)',
              borderRadius: 20,
              marginBottom: 20,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#8B5CF6', boxShadow: '0 0 6px #8B5CF6' }} />
              <p style={{ fontSize: 12, color: 'var(--purple-light)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.6 }}>
                Próxima comida
              </p>
              <span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--text-muted)', background: 'var(--bg-card)', padding: '3px 10px', borderRadius: 10 }}>
                {proxima.hora}
              </span>
            </div>
            <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
              <span style={{ fontSize: 36 }}>{proxima.icon}</span>
              <div>
                <p style={{ fontWeight: 700, fontSize: 16 }}>{proxima.nombre}</p>
                <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginTop: 2 }}>{proxima.desc}</p>
                <p style={{ color: 'var(--purple-light)', fontSize: 12, marginTop: 4, fontWeight: 600 }}>{proxima.cal} kcal</p>
              </div>
            </div>
          </motion.div>
        ) : null
      })()}

      {/* Entrenamiento hoy */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        style={{
          padding: '16px',
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: 20,
          marginBottom: 20,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <p style={{ fontWeight: 700, fontSize: 15 }}>💪 Entrenamiento de hoy</p>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{ejerciciosCompletos}/{EJERCICIO_HOY.length}</span>
        </div>
        {/* Progress bar */}
        <div style={{ height: 4, background: 'var(--border)', borderRadius: 2, marginBottom: 14, overflow: 'hidden' }}>
          <div style={{
            height: '100%',
            width: `${(ejerciciosCompletos / EJERCICIO_HOY.length) * 100}%`,
            background: 'linear-gradient(90deg, #8B5CF6, #06B6D4)',
            borderRadius: 2,
            transition: 'width 0.5s ease',
          }} />
        </div>
        {EJERCICIO_HOY.slice(0, 3).map((ej, i) => (
          <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 10 }}>
            <div style={{
              width: 22, height: 22, borderRadius: '50%', flexShrink: 0,
              background: ej.completado ? 'linear-gradient(135deg, #8B5CF6, #06B6D4)' : 'var(--bg-card-hover)',
              border: ej.completado ? 'none' : '1px solid var(--border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11,
            }}>
              {ej.completado ? '✓' : ''}
            </div>
            <div>
              <p style={{ fontSize: 14, fontWeight: ej.completado ? 400 : 600, color: ej.completado ? 'var(--text-muted)' : 'var(--text-primary)', textDecoration: ej.completado ? 'line-through' : 'none' }}>
                {ej.nombre}
              </p>
              <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{ej.detalle}</p>
            </div>
          </div>
        ))}
        {EJERCICIO_HOY.length > 3 && (
          <p style={{ fontSize: 12, color: 'var(--text-secondary)', textAlign: 'center', marginTop: 4 }}>
            +{EJERCICIO_HOY.length - 3} ejercicios más
          </p>
        )}
      </motion.div>

      {/* Tareas pendientes */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        style={{
          padding: '16px',
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: 20,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <p style={{ fontWeight: 700, fontSize: 15 }}>📋 Tareas de hoy</p>
          <span style={{ fontSize: 12, color: 'var(--green)', fontWeight: 600 }}>{tareasCompletas} completadas</span>
        </div>
        {TAREAS_HOY.map((t, i) => (
          <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 10 }}>
            <div style={{
              width: 20, height: 20, borderRadius: 6, flexShrink: 0,
              background: t.completada ? 'linear-gradient(135deg, #10B981, #06B6D4)' : 'transparent',
              border: t.completada ? 'none' : '1px solid var(--border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11,
            }}>
              {t.completada ? '✓' : ''}
            </div>
            <p style={{
              fontSize: 14, flex: 1,
              color: t.completada ? 'var(--text-muted)' : 'var(--text-primary)',
              textDecoration: t.completada ? 'line-through' : 'none',
            }}>
              {t.texto}
            </p>
            <span style={{
              fontSize: 11, padding: '2px 8px', borderRadius: 6,
              background: t.tipo === 'trabajo' ? 'rgba(139,92,246,0.1)' : 'rgba(16,185,129,0.1)',
              color: t.tipo === 'trabajo' ? 'var(--purple-light)' : 'var(--green)',
            }}>
              {t.tipo}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  )
}

function ComidasTab() {
  const [completados, setCompletados] = useState(
    COMIDAS_HOY.reduce((a, c, i) => ({ ...a, [i]: c.estado === 'completado' }), {})
  )

  const toggle = (i) => setCompletados(prev => ({ ...prev, [i]: !prev[i] }))

  return (
    <div style={{ paddingBottom: 100 }}>
      <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 6 }}>Plan de hoy</h2>
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 20 }}>
        {Object.values(completados).filter(Boolean).length} de {COMIDAS_HOY.length} comidas completadas
      </p>

      {/* Barra de progreso calórico */}
      <div style={{ padding: '16px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 20, marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Calorías consumidas</p>
          <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--purple-light)' }}>
            {COMIDAS_HOY.filter((_, i) => completados[i]).reduce((a, c) => a + c.cal, 0)} /
            {COMIDAS_HOY.reduce((a, c) => a + c.cal, 0)} kcal
          </p>
        </div>
        <div style={{ height: 6, background: 'var(--border)', borderRadius: 3, overflow: 'hidden' }}>
          <div style={{
            height: '100%',
            width: `${(COMIDAS_HOY.filter((_, i) => completados[i]).reduce((a, c) => a + c.cal, 0) / COMIDAS_HOY.reduce((a, c) => a + c.cal, 0)) * 100}%`,
            background: 'linear-gradient(90deg, #8B5CF6, #06B6D4)',
            borderRadius: 3,
            transition: 'width 0.4s ease',
          }} />
        </div>
      </div>

      {COMIDAS_HOY.map((comida, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.07 }}
          style={{
            padding: '16px',
            background: completados[i] ? 'rgba(16,185,129,0.06)' : 'var(--bg-card)',
            border: `1px solid ${completados[i] ? 'rgba(16,185,129,0.2)' : 'var(--border)'}`,
            borderRadius: 18,
            marginBottom: 12,
            display: 'flex',
            gap: 14,
            alignItems: 'center',
          }}
          onClick={() => toggle(i)}
        >
          <span style={{ fontSize: 34 }}>{comida.icon}</span>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <p style={{
                fontWeight: 700, fontSize: 15,
                textDecoration: completados[i] ? 'line-through' : 'none',
                color: completados[i] ? 'var(--text-muted)' : 'var(--text-primary)',
              }}>
                {comida.nombre}
              </p>
              <span style={{ fontSize: 12, color: 'var(--text-muted)', background: 'var(--bg-card)', padding: '3px 8px', borderRadius: 8 }}>
                {comida.hora}
              </span>
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 3 }}>{comida.desc}</p>
            <p style={{ fontSize: 12, color: 'var(--purple-light)', marginTop: 4, fontWeight: 600 }}>{comida.cal} kcal</p>
          </div>
          <div style={{
            width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
            background: completados[i] ? 'linear-gradient(135deg, #10B981, #06B6D4)' : 'var(--bg-card-hover)',
            border: completados[i] ? 'none' : '1px solid var(--border)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14,
          }}>
            {completados[i] ? '✓' : ''}
          </div>
        </motion.div>
      ))}
    </div>
  )
}

function EjercicioTab() {
  const [completados, setCompletados] = useState(
    EJERCICIO_HOY.reduce((a, e, i) => ({ ...a, [i]: e.completado }), {})
  )

  const toggle = (i) => setCompletados(prev => ({ ...prev, [i]: !prev[i] }))
  const total = EJERCICIO_HOY.length
  const hechos = Object.values(completados).filter(Boolean).length

  return (
    <div style={{ paddingBottom: 100 }}>
      <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 6 }}>Entrenamiento</h2>
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 20 }}>
        Rutina personalizada para hoy
      </p>

      {/* Resumen */}
      <div style={{
        padding: '20px',
        background: 'linear-gradient(135deg, rgba(139,92,246,0.1), rgba(6,182,212,0.08))',
        border: '1px solid rgba(139,92,246,0.2)',
        borderRadius: 20,
        marginBottom: 20,
        textAlign: 'center',
      }}>
        <p style={{ fontSize: 42, fontWeight: 900 }}>
          <span className="gradient-text">{hechos}/{total}</span>
        </p>
        <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>ejercicios completados</p>
        <div style={{ height: 4, background: 'var(--border)', borderRadius: 2, marginTop: 14, overflow: 'hidden' }}>
          <div style={{
            height: '100%', width: `${(hechos / total) * 100}%`,
            background: 'linear-gradient(90deg, #8B5CF6, #06B6D4)', borderRadius: 2, transition: 'width 0.4s',
          }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 12, color: 'var(--text-muted)' }}>
          <span>⏱ ~45 min</span><span>🔥 320 kcal est.</span><span>💪 Fuerza</span>
        </div>
      </div>

      {EJERCICIO_HOY.map((ej, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.08 }}
          style={{
            padding: '16px',
            background: completados[i] ? 'rgba(139,92,246,0.06)' : 'var(--bg-card)',
            border: `1px solid ${completados[i] ? 'rgba(139,92,246,0.2)' : 'var(--border)'}`,
            borderRadius: 16,
            marginBottom: 10,
            display: 'flex',
            gap: 14,
            alignItems: 'center',
            cursor: 'pointer',
          }}
          onClick={() => toggle(i)}
        >
          <div style={{
            width: 36, height: 36, borderRadius: 10, flexShrink: 0,
            background: completados[i] ? 'linear-gradient(135deg, #8B5CF6, #06B6D4)' : 'var(--bg-card-hover)',
            border: completados[i] ? 'none' : '1px solid var(--border)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16,
          }}>
            {completados[i] ? '✓' : String(i + 1)}
          </div>
          <div style={{ flex: 1 }}>
            <p style={{
              fontWeight: 700, fontSize: 15,
              textDecoration: completados[i] ? 'line-through' : 'none',
              color: completados[i] ? 'var(--text-muted)' : 'var(--text-primary)',
            }}>
              {ej.nombre}
            </p>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>{ej.detalle}</p>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

function AgendaTab() {
  const [tareas, setTareas] = useState(TAREAS_HOY)
  const [nuevaTarea, setNuevaTarea] = useState('')

  const toggleTarea = (i) => setTareas(prev => prev.map((t, idx) => idx === i ? { ...t, completada: !t.completada } : t))
  const agregarTarea = () => {
    if (!nuevaTarea.trim()) return
    setTareas(prev => [...prev, { texto: nuevaTarea, completada: false, tipo: 'personal' }])
    setNuevaTarea('')
  }

  return (
    <div style={{ paddingBottom: 100 }}>
      <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 6 }}>Agenda</h2>
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 20 }}>
        Lunes 31 de marzo
      </p>

      {/* Recordatorios del día */}
      <div style={{ padding: '16px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 20, marginBottom: 20 }}>
        <p style={{ fontSize: 13, fontWeight: 700, marginBottom: 14, color: 'var(--text-secondary)' }}>⏰ Recordatorios de hoy</p>
        {[
          { hora: '7:30', texto: 'Desayuno', icon: '🥣', color: '#F59E0B' },
          { hora: '13:00', texto: 'Almuerzo', icon: '🍗', color: '#10B981' },
          { hora: '18:00', texto: 'Entrenamiento', icon: '💪', color: '#8B5CF6' },
          { hora: '21:00', texto: 'Cena', icon: '🥣', color: '#06B6D4' },
        ].map((r, i) => (
          <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: i < 3 ? 12 : 0 }}>
            <span style={{ fontSize: 11, color: 'var(--text-muted)', minWidth: 36 }}>{r.hora}</span>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: r.color, flexShrink: 0 }} />
            <span style={{ fontSize: 14 }}>{r.icon}</span>
            <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{r.texto}</span>
          </div>
        ))}
      </div>

      {/* Nueva tarea */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
        <input
          className="input-field"
          placeholder="Agregar tarea..."
          value={nuevaTarea}
          onChange={e => setNuevaTarea(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && agregarTarea()}
          style={{ flex: 1 }}
        />
        <button
          onClick={agregarTarea}
          style={{
            padding: '0 16px',
            background: 'var(--gradient)',
            border: 'none',
            borderRadius: 14,
            color: 'white',
            fontWeight: 700,
            cursor: 'pointer',
            fontSize: 20,
          }}
        >+</button>
      </div>

      {/* Lista de tareas */}
      <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.6 }}>
        Tareas
      </p>
      {tareas.map((t, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          style={{
            display: 'flex', gap: 12, alignItems: 'center',
            padding: '14px 16px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 14,
            marginBottom: 8,
            cursor: 'pointer',
          }}
          onClick={() => toggleTarea(i)}
        >
          <div style={{
            width: 22, height: 22, borderRadius: 6, flexShrink: 0,
            background: t.completada ? 'linear-gradient(135deg, #10B981, #06B6D4)' : 'transparent',
            border: t.completada ? 'none' : '1px solid var(--border)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12,
          }}>
            {t.completada ? '✓' : ''}
          </div>
          <p style={{
            flex: 1, fontSize: 14, fontWeight: 500,
            color: t.completada ? 'var(--text-muted)' : 'var(--text-primary)',
            textDecoration: t.completada ? 'line-through' : 'none',
          }}>
            {t.texto}
          </p>
          <span style={{
            fontSize: 11, padding: '3px 8px', borderRadius: 6,
            background: t.tipo === 'trabajo' ? 'rgba(139,92,246,0.1)' : 'rgba(16,185,129,0.1)',
            color: t.tipo === 'trabajo' ? 'var(--purple-light)' : 'var(--green)',
          }}>
            {t.tipo}
          </span>
        </motion.div>
      ))}
    </div>
  )
}

export default function Dashboard({ userData }) {
  const [activeTab, setActiveTab] = useState('home')
  const contentRef = useRef(null)

  const changeTab = (id) => {
    setActiveTab(id)
    if (contentRef.current) contentRef.current.scrollTop = 0
    window.scrollTo(0, 0)
  }

  const renderTab = () => {
    switch (activeTab) {
      case 'home': return <HomeTab userData={userData} />
      case 'comidas': return <ComidasTab />
      case 'ejercicio': return <EjercicioTab />
      case 'agenda': return <AgendaTab />
      default: return <HomeTab userData={userData} />
    }
  }

  return (
    <div style={{ position: 'relative', width: '100%', minHeight: 844 }}>
      <div className="orb orb-purple" style={{ opacity: 0.4 }} />
      <div className="orb orb-cyan" style={{ opacity: 0.3 }} />

      {/* Content */}
      <div ref={contentRef} style={{ padding: '56px 24px 0', position: 'relative', zIndex: 1, minHeight: 844 }}>
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          {renderTab()}
        </motion.div>
      </div>

      {/* Bottom nav */}
      <div style={{
        position: 'fixed',
        bottom: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: 390,
        padding: '12px 20px 28px',
        background: 'rgba(15,15,26,0.95)',
        backdropFilter: 'blur(20px)',
        borderTop: '1px solid var(--border)',
        display: 'flex',
        justifyContent: 'space-around',
        zIndex: 100,
      }}>
        {NAV_ITEMS.map(item => {
          const Icon = item.icon
          const isActive = activeTab === item.id
          return (
            <button
              key={item.id}
              onClick={() => changeTab(item.id)}
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                background: 'none', border: 'none', cursor: 'pointer', padding: '6px 12px',
                borderRadius: 12, transition: 'all 0.2s',
              }}
            >
              <Icon
                size={22}
                strokeWidth={isActive ? 2.2 : 1.6}
                color={isActive ? '#A78BFA' : '#4A4A60'}
                style={{ transition: 'all 0.2s', transform: isActive ? 'scale(1.1)' : 'scale(1)' }}
              />
              <span style={{
                fontSize: 10, fontWeight: 600,
                color: isActive ? 'var(--purple-light)' : 'var(--text-muted)',
                transition: 'color 0.2s',
              }}>
                {item.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="nav-dot"
                  style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--purple)', marginTop: 2 }}
                />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
