/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'bg-deepest': 'var(--bg-deepest)',
        'bg-base': 'var(--bg-base)',
        'bg-surface-low': 'var(--bg-surface-low)',
        'bg-surface': 'var(--bg-surface)',
        'bg-surface-high': 'var(--bg-surface-high)',
        'bg-surface-highest': 'var(--bg-surface-highest)',
        green: {
          DEFAULT: 'var(--color-green)',
          dim: 'var(--color-green-dim)',
          bright: 'var(--color-green-bright)',
        },
        amber: {
          DEFAULT: 'var(--color-amber)',
          dim: 'var(--color-amber-dim)',
        },
        gold: 'var(--color-gold)',
        error: {
          DEFAULT: 'var(--color-error)',
          container: 'var(--color-error-container)',
          text: 'var(--color-error-text)',
        },
        'text-primary': 'var(--text-primary)',
        'text-secondary': 'var(--text-secondary)',
        'text-dim': 'var(--text-dim)',
        'text-on-green': 'var(--text-on-green)',
        'text-on-amber': 'var(--text-on-amber)',
        'border-primary': 'var(--border-primary)',
        'border-secondary': 'var(--border-secondary)',
        bm: {
          bg: 'var(--color-bm-bg)',
          border: 'var(--color-bm-border)',
          text: 'var(--color-bm-text)',
        },
      },
      fontFamily: {
        headline: ['Space Grotesk', 'monospace'],
        body: ['Space Grotesk', 'monospace'],
        label: ['Space Grotesk', 'monospace'],
        mono: ['Space Mono', 'monospace'],
      },
      borderRadius: {
        DEFAULT: '0px',
        sm: '0px',
        md: '0px',
        lg: '0px',
        xl: '0px',
        '2xl': '0px',
        '3xl': '0px',
        full: '9999px',
      },
      spacing: {
        topbar: 'var(--topbar-height)',
        sidebar: 'var(--sidebar-width)',
      },
    },
  },
  plugins: [],
};
