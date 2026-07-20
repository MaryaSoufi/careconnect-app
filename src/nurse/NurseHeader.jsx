export default function NurseHeader({ view, onBack, onSwitchMode }) {
  return (
    <header className="flex items-center justify-between border-b border-hairline bg-warmwhite px-8 py-4">
      <div className="flex items-center gap-3">
        {view === 'family' && (
          <button
            onClick={onBack}
            className="rounded-full border border-hairline bg-white px-3 py-1.5 text-xs font-semibold text-ink-mid transition-colors hover:bg-sage hover:text-sage-dark"
          >
            ← Queue
          </button>
        )}
        <div>
          <div className="font-display text-lg font-semibold text-ink">🌿 CareConnect</div>
          <div className="-mt-0.5 text-[11px] font-medium uppercase tracking-wide text-ink-light">for Nurses</div>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button
          onClick={onSwitchMode}
          className="rounded-full border border-hairline bg-white px-3.5 py-1.5 text-xs font-semibold text-ink-mid transition-colors hover:bg-sage hover:text-sage-dark"
        >
          📱 Viewing as Sandra — switch to Joanna's app
        </button>
        <div className="flex items-center gap-2.5">
          <div className="text-right">
            <div className="text-sm font-semibold text-ink">Sandra R.</div>
            <div className="text-[11px] text-ink-light">Registered Nurse</div>
          </div>
          <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-sky to-plum font-display text-sm font-semibold text-white">
            SR
            <div className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-warmwhite bg-green-500" />
          </div>
        </div>
      </div>
    </header>
  )
}
