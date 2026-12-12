import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Journey from './components/Journey'
import Technologies from './components/Technologies'
import Projects from './components/Projects'
import ProfessionalInterests from './components/ProfessionalInterests'
import Contact from './components/Contact'
import Footer from './components/Footer'
export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero /><About /><Journey /><Technologies /><Projects /><ProfessionalInterests /><Contact />
      </main>
      <Footer />
    </>
  )
}
