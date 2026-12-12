import { ArrowRight, Mail } from 'lucide-react'
import { profile } from '../data'
export default function Hero() {
  return (
    <section id="inicio" className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-28 sm:px-6 md:gap-12 md:pb-20 md:pt-36 md:grid-cols-[1.4fr_1fr]">
      <div className="reveal in order-2 md:order-1">
        <p className="mb-4 font-mono text-sm text-accent">{'> olá, eu sou'}</p>
        <h1 className="text-4xl font-bold sm:text-5xl tracking-tight text-white md:text-6xl">{profile.name}</h1>
        <p className="mt-5 bg-gradient-to-r from-accent to-accent2 bg-clip-text text-xl font-semibold text-transparent sm:text-2xl md:text-3xl">
          Transformando ideias em soluções através da tecnologia.
        </p>
        <p className="mt-5 text-lg text-zinc-200">Desenvolvedora em formação, apaixonada por tecnologia, programação e criação de soluções digitais.</p>
        <p className="mt-4 max-w-xl text-zinc-400">
          Estou construindo minha trajetória na tecnologia por meio de estudos, projetos práticos e aprendizado constante. Tenho interesse especial em desenvolvimento Backend e gosto de entender como sistemas funcionam por trás das interfaces.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projetos" className="btn-primary">Conheça meus projetos <ArrowRight size={16} /></a>
          <a href="#contato" className="btn-ghost"><Mail size={16} /> Entre em contato</a>
        </div>
      </div>
      <div className="relative order-1 mx-auto w-52 sm:w-64 md:order-2 md:w-full md:max-w-sm">
        <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-accent/50 to-accent2/30 opacity-60 blur-2xl" aria-hidden="true" />
        <img src={profile.photo} alt="Foto de Emily Lamin" width="800" height="800" fetchPriority="high"
          className="relative aspect-square w-full rounded-[2rem] border border-accent/40 object-cover shadow-2xl" />
      </div>
    </section>
  )
}
