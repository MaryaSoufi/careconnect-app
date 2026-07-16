import { useTriage } from '../context/TriageContext'

const NAV_ITEMS = [
  { key: 'home', icon: '🏠', label: 'Home', accent: 'bg-sage-light' },
  { key: 'triage', icon: '🩺', label: 'Symptom', accent: 'bg-coral-light' },
  { key: 'log', icon: '📋', label: 'Care log', accent: 'bg-mustard-light' },
  { key: 'family', icon: '👨‍👩‍👧', label: 'Family', accent: 'bg-sky-light' },
  { key: 'pro', icon: '👩‍⚕️', label: 'My Nurse', accent: 'bg-plum-light' },
]

export default function BottomNav({ activeScreen, onNavigate }) {
  const { reset } = useTriage()

  const handleClick = (key) => {
    if (key === 'triage') reset()
    onNavigate(key)
  }

  return (
    <nav className="sticky bottom-0 flex flex-shrink-0 justify-around border-t border-hairline bg-warmwhite/95 px-3 pb-6 pt-3 backdrop-blur-md">
      {NAV_ITEMS.map((item) => {
        const isActive = activeScreen === item.key
        return (
          <button
            key={item.key}
            onClick={() => handleClick(item.key)}
            className="flex flex-col items-center gap-1 rounded-card-sm border-none bg-transparent px-2.5 py-1 transition-colors"
          >
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-full text-[19px] leading-none transition-colors ${
                isActive ? item.accent : ''
              }`}
            >
              {item.icon}
            </span>
            <span className={`text-[10px] ${isActive ? 'font-semibold text-ink' : 'font-medium text-ink-light'}`}>
              {item.label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
