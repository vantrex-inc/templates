import { useState } from 'preact/hooks'
import './app.css'

type Project = {
  name: string
  description: string
  progress: number
  team: string
  color: string
}

const initialProjects: Project[] = [
  { name: 'Website refresh', description: 'Design system · Marketing', progress: 72, team: 'AL', color: 'violet' },
  { name: 'Mobile onboarding', description: 'Product · Experience', progress: 48, team: 'MK', color: 'orange' },
  { name: 'Spring campaign', description: 'Brand · Content', progress: 91, team: 'JT', color: 'green' },
]

export function App() {
  const [projects, setProjects] = useState(initialProjects)
  const [showAll, setShowAll] = useState(false)

  function addProject() {
    setProjects((current) => [
      ...current,
      { name: 'New project', description: 'Planning · Just started', progress: 0, team: 'YOU', color: 'blue' },
    ])
    setShowAll(true)
  }

  const visibleProjects = showAll ? projects : projects.slice(0, 3)

  return (
    <div class="dashboard">
      <aside class="sidebar">
        <a class="brand" href="#overview"><span class="brand-mark">o</span> orbit</a>
        <p class="side-label">WORKSPACE</p>
        <nav aria-label="Workspace navigation">
          <a class="nav-item active" href="#overview"><span class="nav-icon">▦</span> Overview</a>
          <a class="nav-item" href="#projects"><span class="nav-icon">◫</span> Projects <span class="nav-count">{projects.length}</span></a>
          <a class="nav-item" href="#team"><span class="nav-icon">◎</span> Team</a>
          <a class="nav-item" href="#settings"><span class="nav-icon">⚙</span> Settings</a>
        </nav>
        <div class="sidebar-bottom">
          <div class="workspace-avatar">S</div>
          <div><strong>Studio North</strong><span>Free workspace</span></div>
          <span class="more">···</span>
        </div>
      </aside>

      <main class="main-content" id="overview">
        <header class="topbar">
          <span>Tuesday, May 21, 2025</span>
          <div class="profile"><button type="button" aria-label="Notifications">♧<i></i></button><span class="profile-avatar">A</span><strong>Alex Morgan</strong></div>
        </header>

        <section class="welcome">
          <div>
            <p class="overline">YOUR WORKSPACE</p>
            <h1>Good morning, Alex <span>✳</span></h1>
            <p class="subheading">Here&apos;s what&apos;s happening with your projects today.</p>
          </div>
          <button class="create-button" type="button" onClick={addProject}><span>＋</span> New project</button>
        </section>

        <section class="metrics" aria-label="Workspace summary">
          <article class="metric-card"><span class="metric-icon purple">◫</span><p>Active projects</p><strong>{projects.length.toString().padStart(2, '0')}</strong><span class="metric-note">Across your workspace</span></article>
          <article class="metric-card"><span class="metric-icon amber">◷</span><p>Hours tracked</p><strong>128<span class="metric-unit">h</span></strong><span class="metric-note positive">↗ 12% <span>vs. last month</span></span></article>
          <article class="metric-card"><span class="metric-icon mint">✓</span><p>Tasks completed</p><strong>36</strong><span class="metric-note positive">↗ 8% <span>vs. last month</span></span></article>
        </section>

        <section class="projects-section" id="projects">
          <div class="section-head">
            <div><p class="overline">KEEP THINGS MOVING</p><h2>Your projects</h2></div>
            <button class="text-button" type="button" onClick={() => setShowAll((value) => !value)}>{showAll ? 'Show less' : 'View all projects'} <span>→</span></button>
          </div>
          <div class="project-list">
            {visibleProjects.map((project, index) => (
              <article class="project-row" key={`${project.name}-${index}`}>
                <div class={`project-symbol ${project.color}`}>{project.name.slice(0, 1)}</div>
                <div class="project-title"><h3>{project.name}</h3><p>{project.description}</p></div>
                <div class="progress-column"><div class="progress-label"><span>Progress</span><strong>{project.progress}%</strong></div><div class="progress-track"><span class={project.color} style={{ width: `${project.progress}%` }}></span></div></div>
                <div class="team-avatar">{project.team}</div>
                <button class="row-menu" type="button" aria-label={`More options for ${project.name}`}>···</button>
              </article>
            ))}
          </div>
        </section>

        <section class="bottom-grid">
          <article class="activity-card">
            <div class="section-head"><div><p class="overline">RECENT UPDATES</p><h2>Activity</h2></div><button class="text-button" type="button">See all <span>→</span></button></div>
            <div class="activity-item"><span class="activity-avatar green">M</span><p><strong>Mia Chen</strong> completed a task in <b>Website refresh</b><small>12 minutes ago</small></p></div>
            <div class="activity-item"><span class="activity-avatar peach">J</span><p><strong>Jordan Taylor</strong> shared a new file<small>1 hour ago</small></p></div>
          </article>
          <article class="focus-card">
            <span class="focus-spark">✳</span>
            <p class="overline">A LITTLE REMINDER</p>
            <h2>Great work<br />takes a team.</h2>
            <p>Celebrate the small wins along the way. You&apos;re making good things happen.</p>
            <span class="focus-decoration">orbit · 2025</span>
          </article>
        </section>
      </main>
    </div>
  )
}
