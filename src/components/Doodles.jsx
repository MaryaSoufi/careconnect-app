// Small hand-drawn-feeling SVG accents used to warm up the screens.
// Kept intentionally simple/wobbly rather than pixel-perfect icon-set style.

export function PlantDoodle({ className = '' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none">
      <path d="M50 88 L50 46" stroke="#4A7C59" strokeWidth="4" strokeLinecap="round" />
      <path
        d="M50 60c-4-16-20-22-32-18 2 16 16 26 32 18Z"
        fill="#6B9E7A"
      />
      <path
        d="M50 52c4-18 22-24 34-18-2 17-17 27-34 18Z"
        fill="#4A7C59"
      />
      <path
        d="M50 46c-2-12-14-16-22-12 3 11 12 17 22 12Z"
        fill="#C8DEC8"
      />
      <path
        d="M27 88c0-14 10-24 23-24s23 10 23 24"
        fill="#D9A441"
        opacity="0.25"
      />
      <path d="M25 88h50" stroke="#C1654A" strokeWidth="5" strokeLinecap="round" />
      <path d="M31 88c-2-13 6-22 19-22s21 9 19 22" stroke="#C1654A" strokeWidth="4" fill="#F4E1D6" />
    </svg>
  )
}

export function SunDoodle({ className = '' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <line
          key={deg}
          x1="50"
          y1="50"
          x2="50"
          y2="12"
          stroke="#D9A441"
          strokeWidth="5"
          strokeLinecap="round"
          transform={`rotate(${deg} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="22" fill="#F2B84B" />
      <circle cx="42" cy="47" r="2.4" fill="#2D2D2D" />
      <circle cx="58" cy="47" r="2.4" fill="#2D2D2D" />
      <path d="M41 57c3 4 15 4 18 0" stroke="#2D2D2D" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    </svg>
  )
}

export function HeartDoodle({ className = '' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none">
      <path
        d="M50 86C22 66 10 48 10 32 10 16 24 8 36 14c6 3 11 9 14 15 3-6 8-12 14-15 12-6 26 2 26 18 0 16-12 34-40 54Z"
        fill="#E8735A"
      />
      <path
        d="M32 32c4-4 10-4 13 0"
        stroke="#FAE8E4"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}

export function SparkleDoodle({ className = '', color = '#D9A441' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none">
      <path
        d="M50 8c2 16 6 24 20 26-14 2-18 10-20 26-2-16-6-24-20-26 14-2 18-10 20-26Z"
        fill={color}
      />
      <path
        d="M82 58c1 8 3 11 10 13-7 2-9 5-10 13-1-8-3-11-10-13 7-2 9-5 10-13Z"
        fill={color}
        opacity="0.7"
      />
    </svg>
  )
}

export function HugDoodle({ className = '' }) {
  return (
    <svg viewBox="0 0 140 120" className={className} fill="none">
      <ellipse cx="70" cy="108" rx="46" ry="7" fill="#2D2D2D" opacity="0.06" />
      <path
        d="M46 112c-16 0-26-12-26-28 0-14 9-22 9-34a17 17 0 0 1 34 0c0 12 9 20 9 34 0 16-10 28-26 28Z"
        fill="#C8DEC8"
      />
      <circle cx="46" cy="34" r="17" fill="#F4E1D6" />
      <path
        d="M94 112c-15 0-24-11-24-26 0-13 8-20 8-31a16 16 0 0 1 32 0c0 11 8 18 8 31 0 15-9 26-24 26Z"
        fill="#F2B84B"
      />
      <circle cx="94" cy="40" r="15" fill="#F4E1D6" />
      <path
        d="M60 100c6 6 14 6 20 0"
        stroke="#4A7C59"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="40" cy="32" r="1.8" fill="#2D2D2D" />
      <circle cx="52" cy="32" r="1.8" fill="#2D2D2D" />
      <circle cx="89" cy="38" r="1.8" fill="#2D2D2D" />
      <circle cx="99" cy="38" r="1.8" fill="#2D2D2D" />
    </svg>
  )
}

export function WaveUnderline({ className = '', color = '#D9A441' }) {
  return (
    <svg viewBox="0 0 120 12" className={className} fill="none" preserveAspectRatio="none">
      <path
        d="M2 8c8-8 16-8 24 0s16 8 24 0 16-8 24 0 16 8 24 0 16-8 20-2"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}
