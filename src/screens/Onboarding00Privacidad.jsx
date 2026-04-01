import { motion } from 'framer-motion'
import { ShieldCheck, Lock, Trash2, Ban, HeartPulse } from 'lucide-react'

const GARANTIAS = [
  { icon: Lock, text: 'Tus datos se usan solo para personalizar tu plan', color: '#8B5CF6' },
  { icon: Ban, text: 'Nunca compartimos ni vendemos tu información', color: '#EC4899' },
  { icon: Trash2, text: 'Puedes eliminar tu cuenta cuando quieras', color: '#06B6D4' },
  { icon: HeartPulse, text: 'Los datos de salud se tratan con máxima confidencialidad', color: '#10B981' },
]

export default function Onboarding00Privacidad({ goNext }) {
  return (
    <div className="screen" style={{ justifyContent: 'space-between' }}>
      <div className="orb orb-purple" style={{ opacity: 0.4 }} />
      <div className="orb orb-cyan" style={{ opacity: 0.3 }} />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', zIndex: 1 }}>

        {/* Ícono principal */}
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, type: 'spring', stiffness: 200 }}
          style={{ display: 'flex', justifyContent: 'center', marginBottom: 28 }}
        >
          <div style={{
            width: 80, height: 80, borderRadius: 24,
            background: 'linear-gradient(135deg, rgba(139,92,246,0.15), rgba(6,182,212,0.1))',
            border: '1px solid rgba(139,92,246,0.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <ShieldCheck size={38} color="#A78BFA" strokeWidth={1.6} />
          </div>
        </motion.div>

        {/* Título */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{ textAlign: 'center', marginBottom: 32 }}
        >
          <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 8 }}>
            Antes de empezar
          </h2>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6, padding: '0 8px' }}>
            Te pediremos información personal para crear tu plan.
            Queremos que sepas exactamente cómo la usamos.
          </p>
        </motion.div>

        {/* Garantías */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 20,
            overflow: 'hidden',
            marginBottom: 20,
          }}
        >
          {GARANTIAS.map(({ icon: Icon, text, color }, i) => (
            <div
              key={i}
              style={{
                display: 'flex', alignItems: 'center', gap: 14,
                padding: '14px 16px',
                borderBottom: i < GARANTIAS.length - 1 ? '1px solid var(--border)' : 'none',
              }}
            >
              <div style={{
                width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                background: `${color}15`,
                border: `1px solid ${color}30`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon size={18} color={color} strokeWidth={1.8} />
              </div>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{text}</p>
            </div>
          ))}
        </motion.div>

        {/* Nota datos recogidos */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          style={{
            padding: '12px 16px',
            background: 'rgba(139,92,246,0.06)',
            border: '1px solid rgba(139,92,246,0.15)',
            borderRadius: 14,
          }}
        >
          <p style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.6 }}>
            <span style={{ color: 'var(--purple-light)', fontWeight: 600 }}>Datos que recopilamos: </span>
            nombre, edad, medidas físicas, condiciones de salud, hábitos de alimentación, rutina de ejercicio y horarios.
            Todo se usa exclusivamente para generar tu plan personalizado.
          </p>
        </motion.div>
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        style={{ width: '100%', position: 'relative', zIndex: 1 }}
      >
        <button className="btn-primary" onClick={() => goNext()}>
          Entendido, comenzar →
        </button>
        <p style={{ textAlign: 'center', fontSize: 11, color: 'var(--text-muted)', marginTop: 10, lineHeight: 1.5 }}>
          Al continuar aceptas los Términos de uso y la Política de Privacidad de Ritmo.
        </p>
      </motion.div>
    </div>
  )
}
