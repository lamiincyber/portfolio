export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'], mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'] },
    colors: { ink: '#0a0a0c', panel: '#121216', line: '#26262d', accent: '#8b7cff', accent2: '#4cc9f0' },
  } },
}
