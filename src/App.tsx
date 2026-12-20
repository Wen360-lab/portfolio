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
    <>
     <Header/>
     <div  id="accueil">
      <Hero/>
      <About/>
     </div>
     <Competences/>
     <Technologies/>
     <Projets/>
     <CTA/>
     <Contact/>
    </>
  )
}

export default App
