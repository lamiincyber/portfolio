import { ArrowRight, Github, Linkedin, Mail, FileCode2 } from 'lucide-react'
import { profile } from '../data'
import Window from './Window'

// Trecho de código exibido no editor do Hero. Cada linha é uma lista de [classe, texto].
const code = [
  [['tk-kw', 'class '], ['tk-fn', 'EmilyLamin'], ['', ':']],
  [['', '    papel '], ['tk-kw', '= '], ['tk-str', '"Desenvolvedora em formação"']],
  [['', '    foco  '], ['tk-kw', '= '], ['', '['], ['tk-str', '"Backend"'], ['', ', '], ['tk-str', '"Banco de dados"'], ['', ']']],
  [['', '    stack '], ['tk-kw', '= '], ['', '['], ['tk-str', '"Python"'], ['', ', '], ['tk-str', '"Java"'], ['', ', '], ['tk-str', '"SQL"'], ['', ']']],
  [],
  [['', '    '], ['tk-kw', 'def '], ['tk-fn', 'proximo_passo'], ['', '(self):']],
  [['tk-com', '        # aprender construindo, um projeto de cada vez']],
  [['', '        '], ['tk-kw', 'return '], ['tk-str', '"primeiro estágio em desenvolvimento"']],
]

export default function Hero() {
  return (
    <section id="inicio" className="container-site relative grid min-h-[100svh] grid-cols-1 items-center gap-12 pb-16 pt-28 md:pt-32 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16">
      <div className="reveal in reveal-stagger">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-panel/70 px-3 py-1.5 text-xs text-zinc-400">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Aberta a oportunidades em Tecnologia · {profile.location}
        </p>

        <h1 className="text-[2.6rem] font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-[4.25rem]">
          Olá, sou <span className="text-accent">Emily Lamin</span>.
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-300 md:text-xl">
          Desenvolvedora em formação. Gosto de entender o que acontece por trás das telas — e é para lá que levo meus estudos:{' '}
          <span className="text-white">desenvolvimento Backend, bancos de dados e construção de aplicações.</span>
        </p>

        <p className="mt-4 max-w-xl font-mono text-sm text-zinc-500">
          <span className="text-accent">$</span> técnico em informática → sistemas de informação
        </p>

        <div className="mt-9 flex flex-wrap gap-3">
          <a href="#projetos" className="btn-primary">
            Ver projetos <ArrowRight size={16} aria-hidden="true" />
          </a>
          <a href="#contato" className="btn-ghost">
            <Mail size={16} aria-hidden="true" /> Entrar em contato
          </a>
        </div>

        <ul className="mt-8 flex items-center gap-2" aria-label="Redes profissionais">
          {[
            { href: profile.github, label: 'GitHub', Icon: Github },
            { href: profile.linkedin, label: 'LinkedIn', Icon: Linkedin },
          ].map(({ href, label, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-zinc-400 transition hover:bg-white/5 hover:text-white"
              >
                <Icon size={18} aria-hidden="true" /> {label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="reveal in relative" aria-hidden="true">
        <div className="absolute -inset-4 -z-10 sm:-inset-8 rounded-[3rem] bg-accent/10 blur-3xl" />
        <Window
          title="emily_lamin.py"
          icon={FileCode2}
          right={<span className="text-zinc-600">Python</span>}
          className="shadow-2xl shadow-black/60"
        >
          <pre className="overflow-x-auto px-1 py-5 font-mono text-[11.5px] leading-7 sm:text-[13.5px]">
            {code.map((line, i) => (
              <div key={i} className="flex">
                <span className="w-10 shrink-0 select-none pr-4 text-right text-zinc-700">{i + 1}</span>
                <code className="whitespace-pre text-zinc-300">
                  {line.map(([cls, txt], j) => <span key={j} className={cls}>{txt}</span>)}
                </code>
              </div>
            ))}
          </pre>
          <div className="border-t border-line bg-black/30 px-5 py-4 font-mono text-[12.5px] leading-6">
            <p className="text-zinc-500"><span className="text-accent">❯</span> python emily_lamin.py</p>
            <p className="text-zinc-300">Aprendendo, construindo e evoluindo. <span className="caret" /></p>
          </div>
        </Window>
      </div>
    </section>
  )
}
