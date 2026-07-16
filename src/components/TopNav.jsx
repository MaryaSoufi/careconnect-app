export default function TopNav({ eyebrow, title, showAvatar = false }) {
  return (
    <div className="flex flex-shrink-0 items-center justify-between px-6 pb-2 pt-3">
      <div>
        <div className="mb-0.5 font-hand text-base leading-none text-ink-light">{eyebrow}</div>
        <h1 className="font-display text-[23px] font-semibold text-ink">{title}</h1>
      </div>
      {showAvatar && (
        <button className="flex h-10 w-10 rotate-[-4deg] items-center justify-center rounded-[40%_60%_55%_45%/50%_45%_55%_50%] bg-gradient-to-br from-sage-mid to-sage-dark font-display text-sm font-semibold text-white shadow-card">
          JJ
        </button>
      )}
    </div>
  )
}
