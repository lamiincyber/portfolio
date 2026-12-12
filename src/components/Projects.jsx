import { Github, ExternalLink } from 'lucide-react'
import Section from './Section'
import { projects, profile } from '../data'
function Thumb({ p }) {
  if (p.image) return <img src={p.image} alt={`Captura de tela de ${p.name}`} loading="lazy" className="h-48 w-full object-cover transition duration-500 group-hover:scale-105" />
  return (
    <div className="flex h-48 w-full flex-col justify-center gap-2 bg-gradient-to-br from-accent/20 via-panel to-accent2/10 p-6 font-mono text-xs text-zinc-500" aria-hidden="true">
      <span className="text-accent">{'const projeto ='}</span>
      <span className="pl-4 text-zinc-300">"{p.name}"</span>
      {p.tech.length > 0 && <span className="pl-4">{p.tech.slice(0, 3).join(' · ')}</span>}
    </div>
  )
}
export default function Projects() {
  return (
    <Section id="projetos" eyebrow="projetos" title="Projetos que desenvolvi">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article key={p.name} className="card group flex flex-col overflow-hidden">
            <div className="overflow-hidden border-b border-line"><Thumb p={p} /></div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-lg font-semibold text-white">{p.name}</h3>
              <p className="mt-2 flex-1 text-sm text-zinc-400">{p.description}</p>
              {p.tech.length > 0 && <ul className="mt-4 flex flex-wrap gap-2">
                {p.tech.map((t) => <li key={t} className="rounded-md border border-line px-2 py-1 font-mono text-xs text-accent2">{t}</li>)}
              </ul>}
              <div className="mt-5 flex flex-wrap gap-3">
                <a href={p.github || profile.github} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-4 !py-2"><Github size={16} /> Ver projeto no GitHub</a>
                {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn-primary !px-4 !py-2"><ExternalLink size={16} /> Ver demonstração</a>}
              </div>
            </div>
          </article>
        ))}
        <a href={profile.github} target="_blank" rel="noopener noreferrer"
          className="card flex min-h-[16rem] flex-col items-center justify-center gap-3 border-dashed p-6 text-center text-zinc-400 hover:text-white">
          <Github />
          <span>Mais projetos em breve.<br />Veja todos os repositórios no GitHub.</span>
        </a>
      </div>
    </Section>
  )
}
