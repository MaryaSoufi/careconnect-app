import StatusBar from './StatusBar'
import BottomNav from './BottomNav'
import { SparkleDoodle } from './Doodles'

export default function PhoneShell({ activeScreen, onNavigate, onSwitchMode, children }) {
  return (
    <div className="page-backdrop relative flex min-h-screen flex-col items-center overflow-hidden bg-cream p-4">
      <div className="pointer-events-none absolute -left-10 top-10 h-56 w-56 rounded-full bg-mustard-light opacity-60 blur-2xl" />
      <div className="pointer-events-none absolute -right-16 top-1/3 h-64 w-64 rounded-full bg-sage-light opacity-50 blur-2xl" />
      <div className="pointer-events-none absolute bottom-10 left-1/4 h-40 w-40 rounded-full bg-berry-light opacity-50 blur-2xl" />
      <SparkleDoodle className="sticker pointer-events-none absolute left-6 top-6 h-8 w-8 rotate-[-8deg]" color="#D9A441" />
      <SparkleDoodle className="sticker pointer-events-none absolute bottom-24 right-8 h-6 w-6 rotate-[12deg]" color="#C1654A" />

      <div className="relative flex min-h-[844px] w-[390px] max-w-full flex-col overflow-hidden rounded-[48px] bg-warmwhite shadow-phone">
        <StatusBar />
        {children}
        <BottomNav activeScreen={activeScreen} onNavigate={onNavigate} />
      </div>

      <button
        onClick={onSwitchMode}
        className="relative z-10 mt-5 flex items-center gap-1.5 rounded-full border border-hairline bg-white/80 px-4 py-2 text-xs font-semibold text-ink-mid backdrop-blur transition-colors hover:bg-white hover:text-ink"
      >
        👩‍⚕️ Viewing as Joanna — switch to Nurse Sandra's dashboard
      </button>
    </div>
  )
}
