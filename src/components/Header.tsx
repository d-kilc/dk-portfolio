import ThemeToggle from './ThemeToggle'

const Header = () => (
  <header class="bar">
    <nav class="on-page" aria-label="Main">
      <ul class="nav">
        <li><a href="#projects">Projects</a></li>
        <li><a href="#experience">Experience</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
    <ThemeToggle />
  </header>
)

export default Header
