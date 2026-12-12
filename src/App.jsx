import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Technologies from './components/Technologies'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <Hero />
        <About />
        <Technologies />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
