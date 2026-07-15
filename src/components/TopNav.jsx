export default function TopNav({ eyebrow, title, showAvatar = false }) {
  return (
    <div className="flex flex-shrink-0 items-center justify-between px-6 pb-2 pt-3">
      <div>
        <div className="mb-0.5 text-[13px] text-ink-light">{eyebrow}</div>
        <h1 className="text-[22px] font-bold text-ink">{title}</h1>
      </div>
      {showAvatar && (
        <button className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-sage-mid to-sage-dark text-[15px] font-bold text-white">
          JJ
        </button>
      )}
    </div>
  )
}
