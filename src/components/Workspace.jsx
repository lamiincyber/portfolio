import { ChevronDown, FileCode2, FileText, Folder, GitBranch, Github } from 'lucide-react'
import useReveal from '../useReveal'
import { featuredProjects, moreProjects, workflow, profile } from '../data'

// Representação do meu ambiente de desenvolvimento: explorador com repositórios reais,
// aba com o fluxo de trabalho e barra de status no estilo de um editor.
const repos = [...featuredProjects, ...moreProjects].map((p) => ({
  name: p.github.split('/').pop(),
  href: p.github,
}))

export default function Workspace() {
  const ref = useReveal()
  return (
    <div ref={ref} className="reveal mt-16">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
        <h3 className="text-xl font-semibold text-white">Meu ambiente de desenvolvimento</h3>
        <p className="text-sm text-zinc-500">VS Code, terminal e Git — onde os projetos acontecem.</p>
      </div>

      <div className="window shadow-2xl shadow-black/50">
        <div className="window-bar">
          <span className="flex gap-1.5" aria-hidden="true"><span className="dot" /><span className="dot" /><span className="dot" /></span>
          <span className="mx-auto truncate pr-10 text-zinc-500">lamiincyber<span className="hidden sm:inline"> — Visual Studio Code</span></span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[15rem_minmax(0,1fr)]">
          {/* Explorador */}
          <nav aria-label="Repositórios em destaque" className="border-b border-line bg-black/20 p-3 font-mono text-[12.5px] md:border-b-0 md:border-r">
            <p className="px-2 pb-2 text-[10.5px] uppercase tracking-widest text-zinc-600">Explorer</p>
            <p className="flex items-center gap-1.5 px-2 py-1 text-zinc-300">
              <ChevronDown size={13} aria-hidden="true" /> <Folder size={13} className="text-accent" aria-hidden="true" /> repositórios
            </p>
            <ul>
              {repos.map((r) => (
                <li key={r.name}>
                  <a
                    href={r.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 truncate rounded-md py-1 pl-8 pr-2 text-zinc-500 transition hover:bg-white/5 hover:text-zinc-200"
                  >
                    <Folder size={13} aria-hidden="true" className="shrink-0" />
                    <span className="truncate">{r.name}</span>
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-1.5 py-1 pl-8 text-zinc-500">
                <FileText size={13} aria-hidden="true" /> README.md
              </li>
            </ul>
          </nav>

          {/* Editor */}
          <div className="min-w-0">
            <div className="flex border-b border-line bg-black/10 font-mono text-xs">
              <span className="flex items-center gap-1.5 border-r border-line border-t-2 border-t-accent bg-[#0d0d10] px-4 py-2 text-zinc-200">
                <FileCode2 size={13} aria-hidden="true" /> fluxo_de_trabalho.md
              </span>
              <span className="hidden items-center gap-1.5 px-4 py-2 text-zinc-600 sm:flex">
                <FileText size={13} aria-hidden="true" /> estudos.md
              </span>
            </div>
            <ol className="reveal-stagger grid gap-px bg-line/60 sm:grid-cols-2">
              {workflow.map((w, i) => (
                <li key={w.step} className="bg-[#0d0d10] p-5 sm:p-6">
                  <p className="font-mono text-xs text-accent">0{i + 1}.</p>
                  <p className="mt-2 font-medium text-zinc-100">{w.step}</p>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-500">{w.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Barra de status */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-line bg-accent/10 px-4 py-1.5 font-mono text-[11px] text-zinc-400">
          <span className="flex items-center gap-1.5"><GitBranch size={12} aria-hidden="true" /> main</span>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-white">
            <Github size={12} aria-hidden="true" /> {profile.githubUser}
          </a>
          <span className="ml-auto hidden sm:inline">Python · Java · SQL</span>
          <span className="hidden sm:inline">UTF-8</span>
        </div>
      </div>
    </div>
  )
}
