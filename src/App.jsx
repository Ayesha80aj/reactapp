import { useState } from 'react'
import './App.css'

const ArrowIcon = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="M4 10h12M11 5l5 5-5 5" />
  </svg>
)

const projects = [
  {
    number: '01',
    title: 'Fintech Mobile App',
    type: 'Product Design',
    color: '#7c6ee6',
  },
  {
    number: '02',
    title: 'Editorial Platform',
    type: 'Web Development',
    color: '#dfc7a1',
  },
  {
    number: '03',
    title: 'Brand Identity',
    type: 'Strategy & Design',
    color: '#8fae9a',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="header">
        <a className="brand" href="#top" aria-label="Go to top" onClick={closeMenu}>
          <span className="brand-mark">A</span>
          <span>Alex Morgan</span>
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Independent designer & developer</p>
            <h1>I build digital products <em>with purpose.</em></h1>
            <p className="hero-description">
              Helping ambitious brands turn complex ideas into clear, memorable
              experiences that people enjoy using.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#work">
                View my work <ArrowIcon />
              </a>
              <a className="text-link" href="#contact">Let&apos;s talk</a>
            </div>
          </div>

          <div className="hero-art" aria-label="Abstract portfolio artwork">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="portrait-card">
              <span className="portrait-ring" />
              <span className="portrait-sun" />
            </div>
            <p className="availability"><span /> Available for select projects</p>
          </div>
        </section>

        <section className="work-section" id="work">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span /> Selected work</p>
              <h2>Recent projects</h2>
            </div>
            <a className="text-link" href="#contact">Start a project <ArrowIcon /></a>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-image" style={{ '--project-color': project.color }}>
                  <span className="project-number">{project.number}</span>
                  <div className="project-shape">
                    <span />
                  </div>
                </div>
                <div className="project-meta">
                  <div>
                    <p>{project.type}</p>
                    <h3>{project.title}</h3>
                  </div>
                  <a href="#contact" aria-label={`View ${project.title}`}>
                    <ArrowIcon />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-label">
            <p className="eyebrow"><span /> About</p>
          </div>
          <div className="about-content">
            <h2>Designing thoughtful products is where I do my best work.</h2>
            <div className="about-columns">
              <p>
                I&apos;m a multidisciplinary designer and developer with over 8 years
                of experience creating products for startups and global brands.
              </p>
              <p>
                My approach blends strategy, craft and technology to build work
                that feels simple, useful and distinctly human.
              </p>
            </div>
            <div className="stats">
              <div><strong>8+</strong><span>Years experience</span></div>
              <div><strong>42</strong><span>Projects delivered</span></div>
              <div><strong>12</strong><span>Industry awards</span></div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <p className="eyebrow"><span /> Get in touch</p>
          <h2>Have a project in mind?</h2>
          <p>Let&apos;s make something meaningful together.</p>
          <a className="primary-button" href="mailto:hello@alexmorgan.design">
            hello@alexmorgan.design <ArrowIcon />
          </a>
        </section>
      </main>

      <footer>
        <p>© 2026 Alex Morgan</p>
        <div>
          <a href="#top">Back to top</a>
          <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://www.instagram.com" target="_blank" rel="noreferrer">Instagram</a>
        </div>
      </footer>
    </div>
  )
}

export default App
