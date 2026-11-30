/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Indian folk-art palette
        brand: {
          50:  '#FFF7F0',
          100: '#FDEBD8',
          200: '#FAD0A8',
          300: '#F5B82E', // saffron/yellow accent
          400: '#F5A020',
          500: '#E8742A', // terracotta orange (primary)
          600: '#D4611A',
          700: '#B84E10',
          800: '#8C3A0A',
          900: '#5C2206',
          950: '#2B1A12', // deep brown-black (outlines/text)
        },
        surface: {
          light: '#F4EBE1', // light cream for cards
          card:  '#F4EBE1',
          muted: '#EDE0D4',
          base:  '#E6D8CC', // warm beige base
        },
        // Named semantic tokens
        terra:   '#E8742A',
        coral:   '#E8524A',
        saffron: '#F5B82E',
        teal:    '#7FC4D6',
        foliage: '#7CC4A0',
        magenta: '#E86FA0',
        ink:     '#2B1A12',
        cream:   '#F4EBE1',
        sand:    '#E6D8CC',
      },
      fontFamily: {
        sans:    ['Baloo 2', 'Nunito', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        display: ['Baloo 2', 'Poppins', 'system-ui', 'sans-serif'],
        hindi:   ['Noto Sans Devanagari', 'Baloo 2', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'orb-glow':     'orbGlow 6s ease-in-out infinite alternate',
        'wave-bar':     'waveBar 1.2s ease-in-out infinite alternate',
        'float':        'float 5s ease-in-out infinite',
        'blob-drift':   'blobDrift 12s ease-in-out infinite alternate',
        'chip-bounce':  'chipBounce 0.25s ease',
      },
      keyframes: {
        orbGlow: {
          '0%':   { transform: 'scale(0.96)', filter: 'drop-shadow(0 0 20px rgba(232,116,42,0.45))' },
          '100%': { transform: 'scale(1.04)', filter: 'drop-shadow(0 0 42px rgba(232,82,74,0.65))' },
        },
        waveBar: {
          '0%':   { height: '8px' },
          '100%': { height: '36px' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
        blobDrift: {
          '0%':   { transform: 'translate(0px, 0px) scale(1)' },
          '33%':  { transform: 'translate(18px, -12px) scale(1.04)' },
          '66%':  { transform: 'translate(-10px, 10px) scale(0.97)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        },
        chipBounce: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%':     { transform: 'translateY(-3px)' },
        },
      },
      boxShadow: {
        'soft':     '0 4px 20px -2px rgba(43,26,18,0.08), 0 2px 6px -1px rgba(43,26,18,0.04)',
        'elevated': '6px 6px 0px #2B1A12',
        'sticker':  '4px 4px 0px #2B1A12',
        'sticker-sm':'3px 3px 0px #2B1A12',
        'glow':     '0 0 30px rgba(232,116,42,0.35)',
        'glow-lg':  '0 0 50px rgba(232,82,74,0.45)',
      }
    },
  },
  plugins: [],
}
