import { useState } from 'react'
import { Database, Code2, Folder } from 'lucide-react'
import Section from './Section'
import Workspace from './Workspace'
import { techGroups, levels } from '../data'

function TechIcon({ t }) {
  const [failed, setFailed] = useState(false)
  if (!t.icon || failed) {
    const Fallback = t.name === 'SQL' ? Database : Code2
    return <Fallback className="h-7 w-7 text-accent" aria-hidden="true" />
  }
  return (
    <img
      src={t.icon}
      alt=""
      width="28"
      height="28"
      loading="lazy"
      onError={() => setFailed(true)}
      className={`h-7 w-7 ${t.invert ? 'invert' : ''}`}
    />
  )
}

function LevelBadge({ level }) {
  const isPractice = level === 'pratica'
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 font-mono text-[10.5px] ${
        isPractice ? 'bg-accent/10 text-accent' : 'border border-dashed border-zinc-700 text-zinc-500'
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${isPractice ? 'bg-accent' : 'bg-zinc-600'}`} aria-hidden="true" />
      {levels[level].short}
    </span>
  )
}

export default function Technologies() {
  return (
    <Section
      id="tecnologias"
      index="02"
      eyebrow="stack"
      title="Tecnologias que uso e estudo"
      intro="Organizadas pelo que faço com elas. Separo o que já uso com frequência nos meus projetos do que ainda estou aprofundando."
    >
      <div className="mb-6 flex flex-wrap gap-4 text-xs text-zinc-500">
        {Object.entries(levels).map(([key, l]) => (
          <span key={key} className="inline-flex items-center gap-2">
            <LevelBadge level={key} /> {l.label}
          </span>
        ))}
      </div>

      <div className="reveal-stagger grid grid-cols-1 gap-4 md:grid-cols-2">
        {techGroups.map((g, gi) => (
          <article
            key={g.name}
            className={`card card-hover p-6 ${gi < 2 ? 'border-accent/20' : ''}`}
          >
            <header className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="flex items-center gap-1.5 font-mono text-xs text-zinc-500">
                  <Folder size={13} aria-hidden="true" /> {g.path}
                </p>
                <h3 className="mt-1.5 text-lg font-semibold text-white">{g.name}</h3>
                <p className="mt-1 text-sm text-zinc-500">{g.note}</p>
              </div>
              {gi < 2 && <span className="chip shrink-0 !text-accent">foco</span>}
            </header>
            <ul className="grid gap-2 sm:grid-cols-2">
              {g.items.map((t) => (
                <li
                  key={t.name}
                  className="flex items-center gap-3 rounded-xl border border-line bg-raised/60 px-3.5 py-3 transition hover:border-zinc-700"
                >
                  <TechIcon t={t} />
                  <span className="flex-1 text-sm text-zinc-200">{t.name}</span>
                  <LevelBadge level={t.level} />
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <Workspace />
    </Section>
  )
}
