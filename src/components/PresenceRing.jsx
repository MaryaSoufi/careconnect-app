// The Presence Ring — CareConnect_Design_System.md §6.
// A soft amber ring forms around a nurse's avatar the instant she
// personally acknowledges something. Absent by default; never
// speculative. One 400ms pulse plays when it first forms, never loops.

export default function PresenceRing({ active, pulse = false, size = 40, children }) {
  return (
    <div className="relative inline-flex" style={{ width: size, height: size }}>
      {children}
      {active && (
        <div
          className={`pointer-events-none absolute -inset-1 rounded-full border-[3px] border-amber ${pulse ? 'animate-ringpulse' : ''}`}
          style={{ boxShadow: '0 0 0 8px rgba(224,177,110,0.18)' }}
        />
      )}
    </div>
  )
}
