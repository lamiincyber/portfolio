import useReveal from '../useReveal'
export default function Section({ id, eyebrow, title, children, className = '' }) {
  const ref = useReveal()
  return (
    <section id={id} className={`mx-auto max-w-6xl px-5 py-16 sm:px-6 md:py-24 ${className}`}>
      <div ref={ref} className="reveal">
        {eyebrow && <p className="mb-3 font-mono text-sm text-accent">{'// '}{eyebrow}</p>}
        <h2 className="mb-10 text-3xl font-semibold tracking-tight text-white md:text-4xl">{title}</h2>
        {children}
      </div>
    </section>
  )
}
