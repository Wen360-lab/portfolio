import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Competences from './components/Competences'
import Technologies from './components/Technologies'
import Projets from './components/Projets'
import CTA from './components/CTA'
import Contact from './components/Contact'
import './index.css'

function App() {
  return (
    <div className="w-full overflow-x-clip">
      <Header />
      <main>
        <div id="accueil">
          <Hero />
          <About />
        </div>
        <Competences />
        <Technologies />
        <Projets />
        <CTA />
        <Contact />
      </main>
    </div>
  )
}

export default App