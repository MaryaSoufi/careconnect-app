import { useState } from 'react'
import { ToastProvider } from './context/ToastContext'
import { TriageProvider } from './context/TriageContext'
import PhoneShell from './components/PhoneShell'
import HomeScreen from './screens/HomeScreen'
import TriageScreen from './screens/TriageScreen'
import CareLogScreen from './screens/CareLogScreen'
import FamilyScreen from './screens/FamilyScreen'
import ProfessionalScreen from './screens/ProfessionalScreen'
import NurseApp from './nurse/NurseApp'

const SCREENS = {
  home: HomeScreen,
  triage: TriageScreen,
  log: CareLogScreen,
  family: FamilyScreen,
  pro: ProfessionalScreen,
}

function AppShell() {
  const [activeScreen, setActiveScreen] = useState('home')
  const ActiveScreen = SCREENS[activeScreen]

  return (
    <PhoneShell activeScreen={activeScreen} onNavigate={setActiveScreen}>
      <ActiveScreen onNavigate={setActiveScreen} />
    </PhoneShell>
  )
}

export default function App() {
  if (window.location.pathname.startsWith('/nurse')) {
    return <NurseApp />
  }

  return (
    <ToastProvider>
      <TriageProvider>
        <AppShell />
      </TriageProvider>
    </ToastProvider>
  )
}
