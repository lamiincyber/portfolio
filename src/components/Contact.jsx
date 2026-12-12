import { useState } from 'react'
import { Linkedin, Github, MessageCircle, Mail, Copy, Check, ArrowUpRight } from 'lucide-react'
import Section from './Section'
import { profile } from '../data'

export const links = [
  { label: 'LinkedIn', detail: 'Emily Lamin', href: profile.linkedin, Icon: Linkedin, ext: true },
  { label: 'GitHub', detail: `@${profile.githubUser}`, href: profile.github, Icon: Github, ext: true },
  { label: 'WhatsApp', detail: 'Mensagem direta', href: profile.whatsapp, Icon: MessageCircle, ext: true },
  { label: 'E-mail', detail: profile.email, href: `mailto:${profile.email}`, Icon: Mail, ext: false },
]

function CopyEmail() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }
  return (
    <button type="button" onClick={copy} className="btn-ghost">
      {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
      <span aria-live="polite">{copied ? 'E-mail copiado' : 'Copiar e-mail'}</span>
    </button>
  )
}

export default function Contact() {
  return (
    <Section id="contato" index="05" eyebrow="contato" title="Vamos conversar?">
      <div className="card relative overflow-hidden p-6 sm:p-10 lg:p-12">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/15 blur-3xl" aria-hidden="true" />
        <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
          <div>
            <p className="max-w-lg text-lg leading-relaxed text-zinc-300">
              Estou em busca de oportunidades na área de <span className="text-white">tecnologia e desenvolvimento de software</span>.
              Tenho interesse em aprender, desenvolver minhas habilidades e contribuir com projetos e equipes que valorizem
              inovação, dedicação e crescimento profissional.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className="btn-primary">
                <Mail size={16} aria-hidden="true" /> Enviar e-mail
              </a>
              <CopyEmail />
            </div>
            <p className="mt-6 font-mono text-xs text-zinc-500">
              <span className="text-accent">❯</span> {profile.location} · oportunidades em desenvolvimento de software
            </p>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {links.map(({ label, detail, href, Icon, ext }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex h-full items-center gap-4 rounded-xl border border-line bg-raised/70 p-4 transition hover:-translate-y-0.5 hover:border-accent/40 hover:bg-raised"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-line bg-ink text-zinc-300 transition group-hover:text-accent">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium text-white">{label}</span>
                    <span className="block truncate text-xs text-zinc-500">{detail}</span>
                  </span>
                  <ArrowUpRight size={16} className="shrink-0 text-zinc-600 transition group-hover:text-zinc-300" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
