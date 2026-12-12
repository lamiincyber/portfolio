import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { navItems } from '../data'

// Destaca no menu a seção visível no momento.
function useActiveSection(ids) {
  const [active, setActive] = useState('')
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ids])
  return active
}

const ids = navItems.map((i) => i.id)

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(ids)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const mq = window.matchMedia('(min-width: 768px)')
    const onMq = () => mq.matches && setOpen(false)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    mq.addEventListener('change', onMq)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('scroll', onScroll)
      mq.removeEventListener('change', onMq)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  const solid = scrolled || open
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        solid ? 'border-line/80 bg-ink/80 backdrop-blur-xl' : 'border-transparent bg-transparent'
      }`}
    >
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-lg focus:bg-accent focus:px-3 focus:py-2 focus:text-ink">
        Pular para o conteúdo
      </a>
      <nav className="container-site flex h-16 items-center justify-between" aria-label="Principal">
        <a href="#inicio" className="font-mono text-sm text-zinc-200 transition hover:text-white" aria-label="Emily Lamin — início">
          <span className="text-accent">~/</span>emily<span className="text-zinc-500">.lamin</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((i) => (
            <li key={i.id}>
              <a
                href={`#${i.id}`}
                aria-current={active === i.id ? 'true' : undefined}
                className={`rounded-lg px-3 py-2 text-sm transition ${
                  active === i.id ? 'text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {active === i.id && <span className="mr-1 font-mono text-accent" aria-hidden="true">›</span>}
                {i.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          className="-mr-2 rounded-lg p-2 text-zinc-300 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="menu-mobile"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <ul id="menu-mobile" className="container-site max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line pb-4 pt-2 md:hidden">
          {navItems.map((i, n) => (
            <li key={i.id}>
              <a
                href={`#${i.id}`}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 border-b border-line/60 py-4 text-base text-zinc-200"
              >
                <span className="font-mono text-xs text-zinc-600">0{n + 1}</span>
                {i.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
