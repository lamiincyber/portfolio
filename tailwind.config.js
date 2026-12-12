export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        ink: '#09090b',      // fundo
        panel: '#111114',    // cards
        raised: '#17171b',   // elementos elevados
        line: '#24242a',     // bordas
        accent: '#8b7cff',   // destaque principal (roxo)
        accent2: '#6cb6ff',  // apoio (azul), usado com moderação
      },
      maxWidth: { site: '72rem' },
    },
  },
}
