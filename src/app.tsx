import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Experience from './components/Experience'
import About from './components/About'
import Contact from './components/Contact'
import './app.css'

const App = () => (
  <div class="split">
    <Header />
    <main>
      <Hero />
      <Projects />
      <Experience />
      <About />
      <Contact />
    </main>
  </div>
)

export default App
