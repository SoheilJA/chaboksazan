/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './404.html',
    './{fa,en}/**/*.html',
    './src/**/*.{js,mjs}',
  ],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      // Light warm surfaces
      warmwhite: '#FAF9F6',
      ivory: '#F3F1EC',
      stone: '#E9E7E1',
      white: '#FFFFFF',
      // Medium neutral surfaces
      mist: '#DCE1E5',
      coolgray: '#D1D6DC',
      bluegray: '#C9D3DC',
      // Dark contrast surfaces
      navy: '#152A40',
      graphite: '#202B36',
      midnight: '#101D2A',
      abyss: '#0A1420',
      // Ink
      ink: '#101D2A',
      inkmute: '#42526A',
      inkfaint: '#6B7A8C',
      // Brand — extracted from the Chabok Sazan Arka logo
      brand: {
        DEFAULT: '#1E07A6',
        hover: '#3A24C4',
        deep: '#14058F',
        night: '#060B41',
        soft: '#EEEBFB',
        tint: '#DDD6F7',
        400: '#8E7CE8',
      },
    },
    fontFamily: {
      sans: ['var(--font-ui)', 'Vazirmatn', 'Manrope', 'sans-serif'],
      display: ['var(--font-ui)', 'Vazirmatn', 'Manrope', 'sans-serif'],
      mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
    },
    extend: {
      fontSize: {
        // Persian display scale
        'display-xl': ['clamp(2.35rem, 1.4rem + 4.2vw, 4.6rem)', { lineHeight: '1.18', letterSpacing: '0em', fontWeight: '800' }],
        'display-lg': ['clamp(1.9rem, 1.2rem + 3vw, 3.4rem)', { lineHeight: '1.22', fontWeight: '800' }],
        'display-md': ['clamp(1.55rem, 1.1rem + 2.1vw, 2.5rem)', { lineHeight: '1.3', fontWeight: '800' }],
        'display-sm': ['clamp(1.3rem, 1.05rem + 1.3vw, 1.85rem)', { lineHeight: '1.35', fontWeight: '700' }],
        // Body scale
        'lead': ['clamp(1.02rem, .95rem + .35vw, 1.2rem)', { lineHeight: '1.9' }],
        'body': ['1rem', { lineHeight: '1.95' }],
        'sm-body': ['.9rem', { lineHeight: '1.8' }],
        // Micro labels
        'micro': ['.68rem', { lineHeight: '1.4', letterSpacing: '.22em', fontWeight: '600' }],
      },
      spacing: {
        '4.5': '1.125rem',
      },
      maxWidth: {
        shell: '82.5rem',
        prose: '46rem',
      },
      padding: {
        shell: 'clamp(1.15rem, .6rem + 2.6vw, 4rem)',
      },
      borderRadius: {
        arch: '999px 999px 18px 18px',
        'arch-sm': '999px 999px 12px 12px',
      },
      boxShadow: {
        card: '0 1px 2px rgb(16 29 42 / .05), 0 12px 32px -12px rgb(16 29 42 / .18)',
        'card-lg': '0 2px 4px rgb(16 29 42 / .05), 0 28px 64px -20px rgb(16 29 42 / .28)',
        pop: '0 24px 70px -18px rgb(6 11 65 / .45)',
        insetline: 'inset 0 0 0 1px rgb(16 29 42 / .08)',
      },
      backgroundImage: {
        'grid-fade': 'linear-gradient(to top, rgb(16 29 42 / .08) 1px, transparent 1px), linear-gradient(to right, rgb(16 29 42 / .08) 1px, transparent 1px)',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'out-soft': 'cubic-bezier(0.33, 1, 0.68, 1)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '.45' },
        },
      },
      animation: {
        marquee: 'marquee 36s linear infinite',
        'pulse-soft': 'pulse-soft 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
