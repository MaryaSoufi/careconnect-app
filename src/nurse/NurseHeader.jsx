import { LogoLockup } from '../components/Logo'

export default function NurseHeader({ view, onBack, onSwitchMode }) {
  return (
    <header className="flex items-center justify-between border-b border-hairline bg-white px-8 py-4">
      <div className="flex items-center gap-3">
        {view === 'family' && (
          <button
            onClick={onBack}
            className="min-h-touch rounded-full border border-hairline bg-white px-3 text-xs font-semibold text-teal transition-colors hover:bg-sage-tint"
          >
            ← Queue
          </button>
        )}
        <div>
          <LogoLockup iconClassName="h-7 w-7" />
          <div className="-mt-0.5 pl-[38px] text-[11px] font-medium uppercase tracking-wide text-teal">for Nurses</div>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button
          onClick={onSwitchMode}
          className="min-h-touch rounded-full border border-hairline bg-white px-3.5 text-xs font-semibold text-teal transition-colors hover:bg-sage-tint"
        >
          📱 Viewing as Sandra — switch to Joanna's app
        </button>
        <div className="flex items-center gap-2.5">
          <div className="text-right">
            <div className="text-sm font-semibold text-teal">Sandra R.</div>
            <div className="text-[11px] text-teal">Registered Nurse</div>
          </div>
          <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-teal text-sm font-semibold text-white">
            SR
            <div className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-green-500" />
          </div>
        </div>
      </div>
    </header>
  )
}
