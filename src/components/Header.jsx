import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { navItems, profile } from '../data'
export default function Header() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const f = () => mq.matches && setOpen(false)
    mq.addEventListener('change', f)
    return () => mq.removeEventListener('change', f)
  }, [])
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-ink/75 backdrop-blur-lg">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6" aria-label="Principal">
        <a href="#inicio" className="font-mono text-sm text-white">
          <span className="text-accent">&lt;</span>{profile.name}<span className="text-accent"> /&gt;</span>
        </a>
        <ul className="hidden gap-7 md:flex">
          {navItems.map((i) => (
            <li key={i.id}><a href={`#${i.id}`} className="text-sm text-zinc-400 transition hover:text-white">{i.label}</a></li>
          ))}
        </ul>
        <button className="-mr-2 p-2 md:hidden" onClick={() => setOpen(!open)} aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <ul className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-ink px-5 py-3 md:hidden">
          {navItems.map((i) => (
            <li key={i.id}><a href={`#${i.id}`} onClick={() => setOpen(false)} className="block py-3.5 text-base text-zinc-300">{i.label}</a></li>
          ))}
        </ul>
      )}
    </header>
  )
}
