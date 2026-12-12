// Moldura de janela (editor/terminal) reutilizada no Hero, Sobre, Projetos e Contato.
export default function Window({ title, icon: Icon, right, children, className = '', bodyClassName = '' }) {
  return (
    <div className={`window ${className}`}>
      <div className="window-bar">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="dot" /><span className="dot" /><span className="dot" />
        </span>
        <span className="ml-2 flex min-w-0 items-center gap-1.5 truncate">
          {Icon && <Icon size={13} aria-hidden="true" />}
          {title}
        </span>
        {right && <span className="ml-auto shrink-0">{right}</span>}
      </div>
      <div className={bodyClassName}>{children}</div>
    </div>
  )
}
