import { Linkedin, Github } from 'lucide-react'
import { profile } from '../data'
export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:px-6 text-sm text-zinc-500 md:flex-row">
        <div className="text-center md:text-left">
          <p className="text-zinc-300">{profile.name} © {new Date().getFullYear()}</p>
          <p>Desenvolvido com dedicação e muito código por Emily Lamin.</p>
        </div>
        <div className="flex items-center gap-5">
          <a href="#contato" className="hover:text-white">Contato</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-white"><Linkedin size={18} /></a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-white"><Github size={18} /></a>
        </div>
      </div>
    </footer>
  )
}
