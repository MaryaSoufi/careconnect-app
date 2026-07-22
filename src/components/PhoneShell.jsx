import StatusBar from './StatusBar'
import BottomNav from './BottomNav'

export default function PhoneShell({ activeScreen, onNavigate, onSwitchMode, children }) {
  return (
    <div className="page-backdrop relative flex min-h-screen flex-col items-center overflow-hidden bg-offwhite p-4">
      <div className="pointer-events-none absolute -left-10 top-10 h-56 w-56 rounded-full bg-sage-tint opacity-70 blur-2xl" />
      <div className="pointer-events-none absolute -right-16 top-1/3 h-64 w-64 rounded-full bg-amber-tint opacity-60 blur-2xl" />

      <div className="relative flex min-h-[844px] w-[390px] max-w-full flex-col overflow-hidden rounded-[48px] bg-white shadow-phone">
        <StatusBar />
        {children}
        <BottomNav activeScreen={activeScreen} onNavigate={onNavigate} />
      </div>

      <button
        onClick={onSwitchMode}
        className="relative z-10 mt-5 flex min-h-touch items-center gap-1.5 rounded-full border border-hairline bg-white/90 px-4 py-2 text-xs font-semibold text-teal backdrop-blur transition-colors hover:bg-white"
      >
        👩‍⚕️ Viewing as Joanna — switch to Nurse Sandra's dashboard
      </button>
    </div>
  )
}
