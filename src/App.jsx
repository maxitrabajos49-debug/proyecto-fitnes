import { useState, useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Splash from './screens/Splash'
import Onboarding00Privacidad from './screens/Onboarding00Privacidad'
import Onboarding01Perfil from './screens/Onboarding01Perfil'
import Onboarding02Objetivo from './screens/Onboarding02Objetivo'
import Onboarding03Rutina from './screens/Onboarding03Rutina'
import Onboarding04Alimentacion from './screens/Onboarding04Alimentacion'
import Onboarding05Ejercicio from './screens/Onboarding05Ejercicio'
import Onboarding06Organizacion from './screens/Onboarding06Organizacion'
import Dashboard from './screens/Dashboard'

const SCREENS = [
  'splash',
  'privacidad',
  'perfil',
  'objetivo',
  'rutina',
  'alimentacion',
  'ejercicio',
  'organizacion',
  'dashboard',
]

const pageVariants = {
  initial: { opacity: 0, x: 60 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -60 },
}

const pageTransition = {
  type: 'tween',
  ease: [0.25, 0.46, 0.45, 0.94],
  duration: 0.35,
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('splash')
  const [userData, setUserData] = useState({})
  const [direction, setDirection] = useState(1)
  const frameRef = useRef(null)

  useEffect(() => {
    if (frameRef.current) {
      frameRef.current.scrollTo(0, 0)
    }
    window.scrollTo(0, 0)
  }, [currentScreen])

  const navigate = (screen, data = {}) => {
    setUserData(prev => ({ ...prev, ...data }))
    setCurrentScreen(screen)
  }

  const goNext = (data = {}) => {
    const idx = SCREENS.indexOf(currentScreen)
    if (idx < SCREENS.length - 1) {
      setDirection(1)
      navigate(SCREENS[idx + 1], data)
    }
  }

  const goBack = () => {
    const idx = SCREENS.indexOf(currentScreen)
    if (idx > 0) {
      setDirection(-1)
      navigate(SCREENS[idx - 1])
    }
  }

  const screenProps = { userData, goNext, goBack, navigate }

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash': return <Splash {...screenProps} />
      case 'privacidad': return <Onboarding00Privacidad {...screenProps} />
      case 'perfil': return <Onboarding01Perfil {...screenProps} />
      case 'objetivo': return <Onboarding02Objetivo {...screenProps} />
      case 'rutina': return <Onboarding03Rutina {...screenProps} />
      case 'alimentacion': return <Onboarding04Alimentacion {...screenProps} />
      case 'ejercicio': return <Onboarding05Ejercicio {...screenProps} />
      case 'organizacion': return <Onboarding06Organizacion {...screenProps} />
      case 'dashboard': return <Dashboard {...screenProps} />
      default: return <Splash {...screenProps} />
    }
  }

  return (
    <div className="phone-frame" ref={frameRef} style={{ overflowY: 'auto' }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScreen}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={pageTransition}
          style={{ width: '100%' }}
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
