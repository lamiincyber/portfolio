import { Linkedin, Github, MessageCircle, Mail } from 'lucide-react'
import Section from './Section'
import { profile } from '../data'
export const links = [
  { label: 'LinkedIn', href: profile.linkedin, Icon: Linkedin, ext: true },
  { label: 'GitHub', href: profile.github, Icon: Github, ext: true },
  { label: 'WhatsApp', href: profile.whatsapp, Icon: MessageCircle, ext: true },
  { label: 'E-mail', href: `mailto:${profile.email}`, Icon: Mail, ext: false },
]
export default function Contact() {
  return (
    <Section id="contato" eyebrow="contato" title="Vamos conversar sobre tecnologia?">
      <p className="mb-8 max-w-2xl text-lg text-zinc-400">Estou aberta a novas oportunidades, conexões profissionais e projetos que contribuam para meu crescimento na tecnologia.</p>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
        {links.map(({ label, href, Icon, ext }) => (
          <li key={label}>
            <a href={href} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="card flex flex-col items-center gap-3 p-6 hover:text-white">
              <Icon /> <span className="text-sm">{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
