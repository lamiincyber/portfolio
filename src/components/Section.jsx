import useReveal from '../useReveal'

// Seção padrão: comentário de código como "eyebrow", título e conteúdo com revelação ao rolar.
export default function Section({ id, index, eyebrow, title, intro, children, className = '' }) {
  const ref = useReveal()
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`container-site py-16 md:py-24 ${className}`}>
      <div ref={ref} className="reveal">
        <header className="mb-10 max-w-2xl md:mb-14">
          <p className="eyebrow mb-3">
            {index && <span className="text-zinc-600">{index} </span>}
            {'// '}{eyebrow}
          </p>
          <h2 id={`${id}-title`} className="text-3xl font-semibold tracking-tight text-white md:text-[2.5rem] md:leading-tight">
            {title}
          </h2>
          {intro && <p className="mt-4 text-base leading-relaxed text-zinc-400 md:text-lg">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}
