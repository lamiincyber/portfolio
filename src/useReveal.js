import { useEffect, useRef } from 'react'

// Adiciona a classe "in" quando o elemento entra na tela (uma única vez).
// Usa threshold 0 + margem inferior: funciona também em seções muito altas no celular,
// em que uma porcentagem mínima visível nunca seria atingida.
export default function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) { el.classList.add('in'); return }
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect() } },
      { threshold: 0, rootMargin: '0px 0px -12% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return ref
}
