export default function TopNav({ eyebrow, title, showAvatar = false }) {
  return (
    <div className="flex min-h-touch flex-shrink-0 items-center justify-between px-6 pb-2 pt-3">
      <div>
        <div className="mb-0.5 text-[13px] font-medium text-teal">{eyebrow}</div>
        <h1 className="text-[23px] font-semibold text-teal">{title}</h1>
      </div>
      {showAvatar && (
        <button className="flex h-11 w-11 items-center justify-center rounded-full bg-teal text-sm font-semibold text-white shadow-card">
          JJ
        </button>
      )}
    </div>
  )
}
