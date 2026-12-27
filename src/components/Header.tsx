import ThemeToggle from './ThemeToggle'

const Header = () => (
  <header class="header">
    <div class="wrap header-row">
      <nav aria-label="Main">
        <ul class="nav">
          <li><a href="#projects">Projects</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
      <ThemeToggle />
    </div>
  </header>
)

export default Header
