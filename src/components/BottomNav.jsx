import { useTriage } from '../context/TriageContext'

const NAV_ITEMS = [
  { key: 'home', icon: '🏠', label: 'Home' },
  { key: 'triage', icon: '🩺', label: 'Symptom' },
  { key: 'log', icon: '📋', label: 'Care log' },
  { key: 'family', icon: '👨‍👩‍👧', label: 'Family' },
  { key: 'pro', icon: '👩‍⚕️', label: 'My Nurse' },
]

export default function BottomNav({ activeScreen, onNavigate }) {
  const { reset } = useTriage()

  const handleClick = (key) => {
    if (key === 'triage') reset()
    onNavigate(key)
  }

  return (
    <nav className="sticky bottom-0 flex flex-shrink-0 justify-around border-t border-hairline bg-offwhite/95 px-2 pb-6 pt-2 backdrop-blur-md">
      {NAV_ITEMS.map((item) => {
        const isActive = activeScreen === item.key
        return (
          <button
            key={item.key}
            onClick={() => handleClick(item.key)}
            className="flex min-h-touch flex-col items-center justify-center gap-1 rounded-card-sm border-none bg-transparent px-2.5 py-1 transition-colors"
          >
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-full text-[19px] leading-none transition-colors ${
                isActive ? 'bg-sage-tint' : ''
              }`}
            >
              {item.icon}
            </span>
            <span className={`text-[10px] ${isActive ? 'font-semibold text-teal' : 'font-medium text-teal'}`}>
              {item.label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
