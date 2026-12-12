import { Github, ExternalLink, Check, Terminal, Globe, ArrowUpRight } from 'lucide-react'
import Section from './Section'
import Window from './Window'
import useReveal from '../useReveal'
import { featuredProjects, moreProjects, webProjects, profile } from '../data'

const ext = { target: '_blank', rel: 'noopener noreferrer' }
const lineClass = { cmd: 'text-zinc-200', out: 'text-zinc-400', ok: 'text-emerald-400', kw: 'tk-kw', com: 'tk-com' }

// Mídia do projeto: captura de tela (em moldura de navegador) ou trecho real em formato terminal.
function Media({ p, compact = false }) {
  if (p.image) {
    const host = p.demo ? p.demo.replace(/^https?:\/\//, '') : 'localhost'
    return (
      <Window title={host} icon={Globe} className={compact ? '' : 'h-full'}>
        <div className="overflow-hidden">
          <img
            src={p.image}
            alt={`Captura de tela do projeto ${p.name}`}
            width="1200"
            height="750"
            loading="lazy"
            decoding="async"
            className={`w-full object-cover object-top transition duration-700 group-hover:scale-[1.02] aspect-[16/10]`}
          />
        </div>
      </Window>
    )
  }
  if (p.preview) {
    return (
      <Window title={p.preview.title} icon={Terminal} className={compact ? '' : 'h-full'}>
        <pre className="flex aspect-[16/10] flex-col justify-center overflow-x-auto px-5 py-6 font-mono text-[11.5px] leading-6 sm:text-[12.5px]">
          {p.preview.lines.map(([kind, text], i) => (
            <code key={i} className={`block whitespace-pre ${lineClass[kind]}`}>
              {kind === 'cmd' && <span className="text-accent">$ </span>}
              {text}
            </code>
          ))}
        </pre>
      </Window>
    )
  }
  return null
}

function Links({ p, small = false }) {
  const size = small ? 'btn-sm' : ''
  return (
    <div className="flex flex-wrap gap-2.5">
      <a href={p.github || profile.github} {...ext} className={`btn-ghost ${size}`} aria-label={`Código de ${p.name} no GitHub`}>
        <Github size={16} aria-hidden="true" /> Código
      </a>
      {p.demo && (
        <a href={p.demo} {...ext} className={`btn-primary ${size}`} aria-label={`Ver ${p.name} publicado`}>
          <ExternalLink size={16} aria-hidden="true" /> {small ? 'Ver site' : 'Ver online'}
        </a>
      )}
    </div>
  )
}

function Tech({ list }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Tecnologias">
      {list.map((t) => <li key={t} className="chip">{t}</li>)}
    </ul>
  )
}

function Featured({ p, i }) {
  const ref = useReveal()
  const flip = i % 2 === 1
  return (
    <article ref={ref} className="reveal card group grid grid-cols-1 gap-6 p-4 sm:p-5 lg:grid-cols-2 lg:items-center lg:gap-10 lg:p-6">
      <div className={flip ? 'lg:order-2' : ''}>
        <Media p={p} />
      </div>
      <div className="px-1 pb-2 lg:px-0 lg:py-2">
        <p className="eyebrow flex items-center gap-2">
          <span className="text-zinc-600">{String(i + 1).padStart(2, '0')}</span> {p.kind}
        </p>
        <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white">{p.name}</h3>
        <p className="mt-3 leading-relaxed text-zinc-400">{p.description}</p>
        <ul className="mt-5 space-y-2">
          {p.features.map((f) => (
            <li key={f} className="flex gap-2.5 text-sm text-zinc-300">
              <Check size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" /> {f}
            </li>
          ))}
        </ul>
        <div className="mt-5"><Tech list={p.tech} /></div>
        <div className="mt-6"><Links p={p} /></div>
      </div>
    </article>
  )
}

function Compact({ p }) {
  return (
    <article className="card card-hover group flex flex-col p-4">
      {(p.image || p.preview) && <Media p={p} compact />}
      <div className="flex flex-1 flex-col px-1 pt-4">
        {p.kind && <p className="font-mono text-xs text-zinc-500">{p.kind}</p>}
        <h3 className="mt-1 font-semibold text-white">{p.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">{p.description}</p>
        <div className="mt-4"><Tech list={p.tech} /></div>
        <div className="mt-5"><Links p={p} small /></div>
      </div>
    </article>
  )
}

function SubHeading({ children, note }) {
  return (
    <div className="mb-6 mt-20 flex flex-wrap items-end justify-between gap-2 border-b border-line pb-4">
      <h3 className="font-mono text-sm text-zinc-300"><span className="text-accent">## </span>{children}</h3>
      {note && <p className="text-sm text-zinc-500">{note}</p>}
    </div>
  )
}

export default function Projects() {
  const moreRef = useReveal()
  const webRef = useReveal()
  return (
    <Section
      id="projetos"
      index="03"
      eyebrow="projetos"
      title="Projetos que desenvolvi"
      intro="Uma seleção dos meus repositórios públicos, começando pelos que mais representam o que quero fazer: sistemas, APIs e dados."
    >
      <div className="space-y-6">
        {featuredProjects.map((p, i) => <Featured key={p.name} p={p} i={i} />)}
      </div>

      <div ref={moreRef} className="reveal">
        <SubHeading note="Java, padrões de projeto e React">Outros projetos de código</SubHeading>
        <div className="reveal-stagger grid grid-cols-1 gap-5 md:grid-cols-2">
          {moreProjects.map((p) => <Compact key={p.name} p={p} />)}
        </div>
      </div>

      <div ref={webRef} className="reveal">
        <SubHeading note="Sites publicados para negócios locais">Sites e landing pages</SubHeading>
        <div className="reveal-stagger grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {webProjects.map((p) => <Compact key={p.name} p={p} />)}
        </div>
      </div>

      <a
        href={`${profile.github}?tab=repositories`}
        {...ext}
        className="group mt-10 flex items-center justify-between gap-4 rounded-2xl border border-dashed border-line px-6 py-5 text-zinc-400 transition hover:border-zinc-600 hover:text-white"
      >
        <span className="flex items-center gap-3">
          <Github size={20} aria-hidden="true" />
          <span>
            Todos os repositórios em <span className="font-mono text-zinc-200">github.com/{profile.githubUser}</span>
          </span>
        </span>
        <ArrowUpRight size={18} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
      </a>
    </Section>
  )
}
