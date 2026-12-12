import { useState } from 'react'
import { Database, Code2 } from 'lucide-react'
import Section from './Section'
import { technologies, focusAreas } from '../data'
function Icon({ t }) {
  const [failed, setFailed] = useState(false)
  if (!t.icon || failed) {
    const Fallback = t.name === 'SQL' ? Database : Code2
    return <Fallback className="h-10 w-10 text-accent" aria-hidden="true" />
  }
  return <img src={t.icon} alt="" width="40" height="40" loading="lazy" onError={() => setFailed(true)} className="h-10 w-10" />
}
export default function Technologies() {
  return (
    <Section id="tecnologias" eyebrow="stack" title="Tecnologias com as quais trabalho">
      <div className="mb-6 grid gap-4 md:grid-cols-3">
        {focusAreas.map((f) => (
          <div key={f.name} className="card border-accent/30 p-6">
            <p className="font-mono text-xs text-accent">foco</p>
            <h3 className="mt-2 font-semibold text-white">{f.name}</h3>
            <p className="mt-2 text-sm text-zinc-400">{f.text}</p>
          </div>
        ))}
      </div>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {technologies.map((t) => (
          <li key={t.name} className="card flex flex-col items-center gap-3 p-5">
            <Icon t={t} />
            <span className="text-sm text-zinc-300">{t.name}</span>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-zinc-500">Em constante aprendizado: cada tecnologia aqui faz parte da minha prática e dos meus estudos.</p>
    </Section>
  )
}
