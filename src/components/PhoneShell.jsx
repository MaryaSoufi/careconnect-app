import StatusBar from './StatusBar'
import BottomNav from './BottomNav'

export default function PhoneShell({ activeScreen, onNavigate, children }) {
  return (
    <div className="flex min-h-screen flex-col items-center bg-cream p-4">
      <div className="flex min-h-[844px] w-[390px] max-w-full flex-col overflow-hidden rounded-[48px] bg-warmwhite shadow-phone">
        <StatusBar />
        {children}
        <BottomNav activeScreen={activeScreen} onNavigate={onNavigate} />
      </div>
    </div>
  )
}
