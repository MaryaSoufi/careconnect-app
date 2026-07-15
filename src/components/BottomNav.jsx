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
    <nav className="sticky bottom-0 flex flex-shrink-0 justify-around border-t border-hairline bg-warmwhite/95 px-4 pb-6 pt-3 backdrop-blur-md">
      {NAV_ITEMS.map((item) => {
        const isActive = activeScreen === item.key
        return (
          <button
            key={item.key}
            onClick={() => handleClick(item.key)}
            className="flex flex-col items-center gap-1 rounded-card-sm border-none bg-transparent px-3 py-1.5 transition-colors hover:bg-peach"
          >
            <span className={`text-[22px] leading-none ${isActive ? 'text-sage-dark' : 'text-ink-light'}`}>
              {item.icon}
            </span>
            <span className={`text-[10px] font-medium ${isActive ? 'font-semibold text-sage-dark' : 'text-ink-light'}`}>
              {item.label}
            </span>
            <span className={`-mt-2 ml-3.5 h-1.5 w-1.5 rounded-full bg-sage-dark ${isActive ? 'block' : 'hidden'}`} />
          </button>
        )
      })}
    </nav>
  )
}
