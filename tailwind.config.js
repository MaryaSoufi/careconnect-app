/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FDF6EE',
        warmwhite: '#FFFBF7',
        peach: '#F5E6D3',
        sage: {
          DEFAULT: '#E8F0E8',
          dark: '#4A7C59',
          mid: '#6B9E7A',
          light: '#C8DEC8',
        },
        coral: {
          DEFAULT: '#E8735A',
          light: '#FAE8E4',
        },
        amber: {
          DEFAULT: '#D4956A',
          light: '#FBF0E6',
        },
        terracotta: {
          DEFAULT: '#C1654A',
          light: '#F4E1D6',
        },
        mustard: {
          DEFAULT: '#D9A441',
          light: '#FBF1DA',
        },
        sky: {
          DEFAULT: '#5B84A6',
          light: '#E3EBF1',
        },
        plum: {
          DEFAULT: '#8C6A9C',
          light: '#EFE6F2',
        },
        berry: {
          DEFAULT: '#C15C7A',
          light: '#F6E3E9',
        },
        ink: {
          DEFAULT: '#2D2D2D',
          mid: '#5A5A5A',
          light: '#8A8A8A',
        },
        hairline: '#EDE0D0',
      },
      borderRadius: {
        card: '20px',
        'card-sm': '12px',
        blob: '42% 58% 63% 37% / 41% 44% 56% 59%',
      },
      boxShadow: {
        card: '0 2px 12px rgba(74,124,89,0.08)',
        'card-md': '0 4px 24px rgba(74,124,89,0.12)',
        phone: '0 32px 80px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.06)',
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'sans-serif',
        ],
        display: ['Fredoka', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        hand: ['Caveat', 'cursive'],
      },
    },
  },
  plugins: [],
}
