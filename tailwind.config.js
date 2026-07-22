/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // CareCircle brand tokens (CareCircle_Brand_Implementation_Guide.md, Section 3)
        offwhite: '#F2F4F3',
        teal: {
          DEFAULT: '#2F4F4F', // Deep Teal — primary text, nav, buttons, wordmark
          mid: '#7FAAA2', // Medium Teal — decorative: icon fills, borders
          tint: '#E7EEEC',
        },
        sage: {
          DEFAULT: '#A8C5BC', // Light Sage — decorative: card fills, hover states
          tint: '#EDF3F1',
        },
        amber: {
          DEFAULT: '#E0B16E', // Signature accent — CTA highlights, logo center, badges
          tint: '#FBF1E2',
        },
        // Functional verdict colors — kept exactly as CareConnect_Design_System.md
        // defines them; the brand refresh above never touches these three.
        verdict: {
          monitor: '#3E6B44',
          'monitor-tint': '#E3EDE4',
          call: '#A8650F',
          'call-tint': '#F5E9D8',
          er: '#A5342A',
          'er-tint': '#F3DEDB',
        },
        hairline: '#DCE4E1',
      },
      borderRadius: {
        card: '20px',
        'card-sm': '12px',
      },
      boxShadow: {
        card: '0 2px 12px rgba(47,79,79,0.08)',
        'card-md': '0 4px 24px rgba(47,79,79,0.12)',
        phone: '0 32px 80px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.06)',
      },
      fontFamily: {
        sans: ['Poppins', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      minHeight: {
        touch: '56px',
      },
      keyframes: {
        ringpulse: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.06)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        ringpulse: 'ringpulse 400ms ease-out 1',
      },
    },
  },
  plugins: [],
}
