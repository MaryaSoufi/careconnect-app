export default function StatusBar() {
  return (
    <div className="flex flex-shrink-0 items-center justify-between px-6 pb-2 pt-3.5 text-xs font-semibold text-teal">
      <span className="text-[15px] font-bold">9:41</span>
      <div className="flex items-center gap-1.5 text-[11px]">
        <span>●●●</span>
        <span>WiFi</span>
        <span>🔋</span>
      </div>
    </div>
  )
}
