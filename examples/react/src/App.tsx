import './App.css'

const projects = [
  { number: '01', name: 'Northstar Coffee', type: 'Brand identity · 2025', tone: 'cream', mark: 'N' },
  { number: '02', name: 'Common Ground', type: 'Digital experience · 2024', tone: 'peach', mark: 'CG' },
  { number: '03', name: 'Goodform Objects', type: 'Art direction · 2024', tone: 'blue', mark: 'G' },
]

function App() {
  return (
    <main>
      <nav className="topbar" aria-label="Main navigation">
        <a className="wordmark" href="#home">fieldwork<span>®</span></a>
        <div className="nav-links">
          <a href="#work">Selected work</a>
          <a href="#about">About</a>
          <a className="contact-link" href="mailto:hello@fieldwork.studio">Let&apos;s talk <span>↗</span></a>
        </div>
      </nav>

      <section className="intro" id="home">
        <p className="eyebrow"><span className="availability-dot" /> Independent creative studio · Brooklyn & everywhere</p>
        <h1>Make good<br />things <em>matter.</em></h1>
        <div className="intro-bottom">
          <p>We build thoughtful brands and digital experiences for people making a positive mark on the world.</p>
          <a className="round-link" href="#work" aria-label="Explore selected work">↓</a>
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="section-heading">
          <h2>Selected work</h2>
          <span>2024 — 2025</span>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project" key={project.number}>
              <a className={`project-art ${project.tone}`} href="mailto:hello@fieldwork.studio">
                <span className="project-number">{project.number} / 03</span>
                <span className="project-mark">{project.mark}</span>
                <span className="project-arrow" aria-hidden="true">↗</span>
              </a>
              <div className="project-caption">
                <h3>{project.name}</h3>
                <p>{project.type}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer id="about">
        <p>Small team. Big-hearted work.</p>
        <a href="mailto:hello@fieldwork.studio">Have a good one in mind? <span>Let&apos;s make it real ↗</span></a>
        <span className="copyright">© Fieldwork Studio 2025</span>
      </footer>
    </main>
  )
}

export default App
