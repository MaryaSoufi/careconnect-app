// CareCircle mark: four curved "hand" shapes in a pinwheel around a
// solid amber center — the caregiver, the nurse, the family, and the
// wider circle of support, meeting at one shared point of trust.
// Rebuilt as a clean SVG per CareCircle_Brand_Implementation_Guide.md §2.

const HAND_COLORS = ['#2F4F4F', '#A8C5BC', '#7FAAA2', '#2F4F4F']

function Hand({ rotation, color }) {
  return (
    <path
      d="M50,50 Q56,34 70,30 A19,19 0 1 1 70,70 Q56,66 50,50 Z"
      fill={color}
      transform={`rotate(${rotation} 50 50)`}
    />
  )
}

export function LogoIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-label="CareCircle">
      {[15, 105, 195, 285].map((rotation, i) => (
        <Hand key={rotation} rotation={rotation} color={HAND_COLORS[i]} />
      ))}
      <circle cx="50" cy="50" r="11" fill="#E0B16E" />
    </svg>
  )
}

export function LogoLockup({ className = '', iconClassName = 'h-8 w-8' }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <LogoIcon className={iconClassName} />
      <span className="font-semibold text-teal" style={{ fontSize: '1.15em' }}>
        carecircle
      </span>
    </div>
  )
}
