import { motion } from 'framer-motion'
import { Apple, Dumbbell, BarChart3, Target, Leaf, CalendarDays } from 'lucide-react'

export default function Splash({ goNext }) {
  return (
    <div className="screen" style={{ justifyContent: 'space-between', alignItems: 'center', textAlign: 'center' }}>
      <div className="orb orb-purple" />
      <div className="orb orb-cyan" />

      {/* Logo area */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7 }}
        style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 20, position: 'relative', zIndex: 1 }}
      >
        {/* App icon */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.6, type: 'spring', stiffness: 200 }}
          style={{
            width: 100,
            height: 100,
            borderRadius: 28,
            background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 20px 60px rgba(139, 92, 246, 0.4)',
            fontSize: 48,
          }}
        >
          ⚡
        </motion.div>

        <div>
          <h1 style={{ fontSize: 48, fontWeight: 900, letterSpacing: -2, lineHeight: 1 }}>
            <span className="gradient-text">Ritmo</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 16, marginTop: 8, letterSpacing: 0.5 }}>
            Tu vida, en tu ritmo
          </p>
        </div>

        {/* Feature pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center', marginTop: 8 }}
        >
          {[
            { icon: Leaf, label: 'Nutrición' },
            { icon: Dumbbell, label: 'Ejercicio' },
            { icon: CalendarDays, label: 'Organización' },
          ].map(({ icon: Icon, label }, i) => (
            <span key={i} style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '6px 14px',
              borderRadius: 20,
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              color: 'var(--text-secondary)',
              fontSize: 13,
              fontWeight: 500,
            }}>
              <Icon size={14} strokeWidth={1.8} />
              {label}
            </span>
          ))}
        </motion.div>

        {/* Illustration */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          style={{
            marginTop: 20,
            width: '100%',
            height: 180,
            background: 'linear-gradient(135deg, rgba(139,92,246,0.08), rgba(6,182,212,0.08))',
            borderRadius: 28,
            border: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 20,
          }}
        >
          {[
            { Icon: Apple, color: '#EC4899', delay: 0 },
            { Icon: Dumbbell, color: '#8B5CF6', delay: 0.4 },
            { Icon: BarChart3, color: '#06B6D4', delay: 0.8 },
            { Icon: Target, color: '#F59E0B', delay: 1.2 },
          ].map(({ Icon, color, delay }, i) => (
            <motion.div
              key={i}
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 2.5, delay }}
              style={{
                width: 56, height: 56,
                borderRadius: 16,
                background: `${color}18`,
                border: `1px solid ${color}35`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <Icon size={26} color={color} strokeWidth={1.6} />
            </motion.div>
          ))}
        </motion.div>

        <p style={{ color: 'var(--text-muted)', fontSize: 13, lineHeight: 1.6, marginTop: 8, padding: '0 16px' }}>
          La app que se adapta a tu vida, no al revés.
          <br />Tu rutina diaria, inteligente y personalizada.
        </p>
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        style={{ width: '100%', position: 'relative', zIndex: 1 }}
      >
        <button className="btn-primary" onClick={() => goNext()}>
          Comenzar mi perfil →
        </button>
        <p style={{ color: 'var(--text-muted)', fontSize: 12, textAlign: 'center', marginTop: 12 }}>
          Tarda solo 3 minutos • Completamente gratis
        </p>
      </motion.div>
    </div>
  )
}
