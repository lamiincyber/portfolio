import { Linkedin, Github, ArrowUp } from 'lucide-react'
import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-site flex flex-col items-center justify-between gap-5 py-8 text-sm text-zinc-500 md:flex-row">
        <p className="text-center md:text-left">
          <span className="text-zinc-300">{profile.name}</span> © {new Date().getFullYear()}
          <span className="mx-2 text-zinc-700">·</span>
          <span className="font-mono text-xs">feito com React, Vite e Tailwind CSS</span>
        </p>
        <div className="flex items-center gap-1">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="rounded-lg p-2 transition hover:bg-white/5 hover:text-white"><Linkedin size={18} /></a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="rounded-lg p-2 transition hover:bg-white/5 hover:text-white"><Github size={18} /></a>
          <a href="#inicio" aria-label="Voltar ao topo" className="ml-2 rounded-lg border border-line p-2 transition hover:border-zinc-600 hover:text-white"><ArrowUp size={16} /></a>
        </div>
      </div>
    </footer>
  )
}
