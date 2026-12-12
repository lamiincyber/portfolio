import { Terminal } from 'lucide-react'
import Section from './Section'
import { interests } from '../data'
export default function ProfessionalInterests() {
  return (
    <Section id="interesses" eyebrow="objetivo" title="O que quero construir">
      <div className="grid items-start gap-10 md:grid-cols-2">
        <p className="text-lg leading-relaxed text-zinc-400">
          Quero crescer na área de desenvolvimento Backend: aprender como sistemas são pensados, como os dados circulam e como as partes de uma aplicação se conectam. Estou em fase de estudo e prática, com muita vontade de aprender, desenvolver soluções e evoluir profissionalmente.
        </p>
        <div className="card overflow-hidden">
          <div className="flex items-center gap-2 border-b border-line px-4 py-3 font-mono text-xs text-zinc-500"><Terminal size={14} /> interesses.md</div>
          <ul className="space-y-3 p-5 font-mono text-sm">
            {interests.map((i) => <li key={i} className="text-zinc-300"><span className="text-accent">→ </span>{i}</li>)}
          </ul>
        </div>
      </div>
    </Section>
  )
}
