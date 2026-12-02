const projects = [
  { name: "Website redesign", team: "Design · 6 tasks", status: "In progress", progress: 72, tone: "violet", initials: "W" },
  { name: "Spring launch", team: "Marketing · 12 tasks", status: "On track", progress: 54, tone: "blue", initials: "S" },
  { name: "Mobile experience", team: "Product · 8 tasks", status: "Needs review", progress: 86, tone: "amber", initials: "M" },
];

const metrics = [
  { label: "Active projects", value: "12", change: "+2 this month" },
  { label: "Tasks completed", value: "84", change: "+18% this week" },
  { label: "Team momentum", value: "92%", change: "Looking good" },
];

const bars = [26, 42, 34, 57, 48, 73, 63, 84, 67, 93, 76, 88, 70, 96];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Planwise home">
          <span className="brand-icon"><i /></span>
          planwise
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#product">Product</a>
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
        </nav>
        <div className="header-actions">
          <a className="login-link" href="#pricing">Log in</a>
          <a className="button button-light button-small" href="#pricing">Get started <span>↗</span></a>
        </div>
        <details className="mobile-nav">
          <summary aria-label="Open navigation menu"><span /><span /></summary>
          <nav aria-label="Mobile navigation">
            <a href="#product">Product</a>
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
          </nav>
        </details>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid" />
        <div className="hero-copy">
          <a className="announcement" href="#features"><span className="announcement-dot" /> Introducing project insights <span className="announcement-arrow">↗</span></a>
          <h1>Make work<br />move <span>forward.</span></h1>
          <p className="hero-description">
            A focused workspace for planning projects, aligning your team, and shipping your best work.
          </p>
          <div className="hero-actions">
            <a className="button button-light" href="#pricing">Start for free <span>↗</span></a>
            <a className="text-link" href="#product">Explore the product <span>↓</span></a>
          </div>
          <p className="hero-footnote">Free for small teams. No credit card required.</p>
        </div>

        <div className="product-wrap" id="product">
          <div className="product-glow" />
          <div className="product-preview" aria-label="Preview of the Planwise project dashboard">
            <div className="window-bar">
              <div className="window-controls"><i /><i /><i /></div>
              <span>app.planwise.com / workspace</span>
              <span className="window-shield">◈ &nbsp; Secure workspace</span>
            </div>
            <div className="dashboard-layout">
              <aside className="dashboard-sidebar">
                <div className="workspace-switch"><span className="workspace-mark">S</span><span><b>Studio North</b><small>Free workspace</small></span><i>⌄</i></div>
                <p className="sidebar-label">WORKSPACE</p>
                <div className="sidebar-link active"><span>◫</span> Overview</div>
                <div className="sidebar-link"><span>▤</span> My tasks <b>4</b></div>
                <div className="sidebar-link"><span>◧</span> Projects</div>
                <div className="sidebar-link"><span>▦</span> Calendar</div>
                <div className="sidebar-bottom"><span className="user-avatar">AM</span><span><b>Alex Morgan</b><small>alex@studio.co</small></span><i>···</i></div>
              </aside>
              <div className="dashboard-main">
                <div className="dashboard-top"><span>Workspace <i>/</i> Overview</span><div><span className="team-avatars"><i>A</i><i>J</i><i>M</i><b>+2</b></span><button type="button">Share</button></div></div>
                <div className="dashboard-heading"><div><p>MONDAY, MAY 19</p><h2>Good morning, Alex <span>✳</span></h2></div><button type="button" className="period-button">Last 7 days &nbsp;⌄</button></div>
                <div className="metric-grid">
                  {metrics.map((metric, index) => (
                    <article className="metric-card" key={metric.label}>
                      <span>{metric.label}</span>
                      <strong>{metric.value}</strong>
                      <small className={index === 2 ? "steady" : ""}><i>{index === 2 ? "●" : "↗"}</i> {metric.change}</small>
                    </article>
                  ))}
                </div>
                <div className="dashboard-lower">
                  <section className="activity-chart">
                    <div className="panel-heading"><div><b>Team activity</b><small>Completed tasks over time</small></div><button type="button">Weekly ⌄</button></div>
                    <div className="chart-area">
                      <div className="chart-y"><span>24</span><span>16</span><span>8</span><span>0</span></div>
                      <div className="chart-content"><div className="chart-lines"><i /><i /><i /><i /></div><div className="chart-bars">{bars.map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</div><div className="chart-x"><span>May 5</span><span>May 9</span><span>May 13</span><span>May 19</span></div></div>
                    </div>
                  </section>
                  <section className="team-card">
                    <div className="panel-heading"><div><b>Team focus</b><small>This week</small></div><span className="focus-indicator">LIVE</span></div>
                    <div className="focus-score"><strong>92<span>%</span></strong><span>Excellent momentum</span></div>
                    <div className="focus-track"><i /></div>
                    <div className="focus-foot"><span>Tasks on track</span><b>23 of 25</b></div>
                  </section>
                </div>
                <section className="projects-table">
                  <div className="panel-heading"><div><b>Projects</b><small>Keep an eye on what&apos;s moving</small></div><a href="#features">View all <span>→</span></a></div>
                  {projects.map((project) => (
                    <div className="project-row" key={project.name}>
                      <span className={`project-mark ${project.tone}`}>{project.initials}</span>
                      <span className="project-name"><b>{project.name}</b><small>{project.team}</small></span>
                      <span className={`project-status ${project.tone}`}><i />{project.status}</span>
                      <span className="project-progress"><i><b className={project.tone} style={{ width: `${project.progress}%` }} /></i><small>{project.progress}%</small></span>
                    </div>
                  ))}
                </section>
              </div>
            </div>
          </div>
          <div className="product-caption"><span><i /> A clearer view of your week</span><span>Planwise workspace · May 2025</span></div>
        </div>
      </section>

      <section className="trust-section">
        <p>BUILT FOR TEAMS THAT CARE ABOUT THE DETAILS</p>
        <div className="trust-roles"><span>PRODUCT</span><i /> <span>DESIGN</span><i /> <span>ENGINEERING</span><i /> <span>OPERATIONS</span><i /> <span>EVERYONE</span></div>
      </section>

      <section className="features-section" id="features">
        <div className="section-intro">
          <p className="eyebrow"><span /> THE WORKSPACE THAT GETS OUT OF YOUR WAY</p>
          <h2>Less noise.<br /><span>More momentum.</span></h2>
          <p>Everything your team needs to stay aligned and make meaningful progress, without adding another layer of busywork.</p>
        </div>
        <div className="feature-grid">
          <article className="feature-card">
            <div className="feature-visual timeline-visual"><span className="visual-label">PROJECT TIMELINE</span><i className="timeline-line" /><b className="timeline-task task-a">Research</b><b className="timeline-task task-b">Design sprint</b><b className="timeline-task task-c">Build &amp; launch</b><span className="today-marker">TODAY</span></div>
            <span className="feature-index">01 / PLAN</span>
            <h3>A plan the whole team can see.</h3>
            <p>Give every project a clear path, with owners, milestones, and the next step all in view.</p>
          </article>
          <article className="feature-card">
            <div className="feature-visual collaboration-visual"><div className="message-bubble bubble-one"><span className="bubble-avatar">AM</span><span><b>Alex Morgan</b><small>Added a note to the launch plan</small></span></div><div className="message-bubble bubble-two"><span className="bubble-avatar purple-avatar">JT</span><span><b>Jordan Taylor</b><small>Looks good. Ready for review.</small></span><i>✓</i></div><div className="collab-presence"><i /><i /><i /><span>3 teammates collaborating</span></div></div>
            <span className="feature-index">02 / ALIGN</span>
            <h3>Good context, right where it counts.</h3>
            <p>Keep decisions and conversations connected to the work, so nobody has to chase the thread.</p>
          </article>
          <article className="feature-card">
            <div className="feature-visual progress-visual"><div className="progress-title"><span>WEEKLY PROGRESS</span><b>+18.4%</b></div><div className="progress-graph"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div><div className="progress-axis"><span>MON</span><span>WED</span><span>FRI</span></div><div className="progress-tooltip"><b>18 tasks</b><small>completed this week</small></div></div>
            <span className="feature-index">03 / MOVE</span>
            <h3>Progress you can actually feel.</h3>
            <p>See what&apos;s moving, what needs attention, and where the team is doing its best work.</p>
          </article>
        </div>
      </section>

      <section className="quote-section">
        <p className="eyebrow"><span /> MADE FOR THE WAY YOU WORK</p>
        <blockquote>“The best tool is the one that lets you focus on the work. Planwise does exactly that.”</blockquote>
        <p className="quote-caption"><span className="quote-avatar">RC</span><span><b>Riley Chen</b><small>Product lead, Common Ground</small></span></p>
      </section>

      <section className="cta-section" id="pricing">
        <div className="cta-grid" />
        <div className="cta-copy"><p className="eyebrow"><span /> YOUR NEXT CHAPTER STARTS HERE</p><h2>Make progress<br />feel <span>effortless.</span></h2><p>Bring your team together and give good ideas the space to become great work.</p></div>
        <div className="cta-actions"><a className="button button-light" href="mailto:hello@planwise.example">Start your free workspace <span>↗</span></a><small>Free for small teams · No card needed</small></div>
      </section>

      <footer className="site-footer">
        <a className="wordmark" href="#top"><span className="brand-icon"><i /></span>planwise</a>
        <p>Less busywork. More meaningful work.</p>
        <nav aria-label="Footer navigation"><a href="#product">Product</a><a href="#features">Features</a><a href="#pricing">Get started</a></nav>
        <span>© Planwise 2026</span>
      </footer>
    </main>
  );
}
