import { useEffect, useState } from 'react'
import { education, experience, learningTopics, products, profile, projects, skillGroups } from './data/resume.js'

const currentYear = new Date().getFullYear()

const icons = {
  arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
  diagonal: <><path d="M7 17 17 7"/><path d="M8 7h9v9"/></>,
  code: <><path d="m8 8-4 4 4 4"/><path d="m16 8 4 4-4 4"/><path d="m14 4-4 16"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 8 8 6 8-6"/></>,
  pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></>,
  chart: <><path d="M4 19h16M6 15l4-5 4 3 6-8"/><path d="M15 5h5v5"/></>,
  grid: <><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></>,
  chat: <><path d="M20 11a8 8 0 0 1-8 8H5l1.5-4A8 8 0 1 1 20 11Z"/><path d="M9 10h6M9 13h4"/></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
  close: <><path d="m6 6 12 12M18 6 6 18"/></>,
}

function Icon({ name, size = 20 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>
}

const navigation = [
  ['projects', 'Projects'],
  ['experience', 'Experience'],
  ['skills', 'Skills'],
  ['about', 'About'],
]

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')
  useEffect(() => {
    const update = () => setActive(window.location.hash.slice(1))
    update()
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  return (
    <header className="header">
      <div className="header__inner wrap">
        <a className="brand" href="#home" onClick={() => setMenuOpen(false)} aria-label="Swarna Kumar Koppala, home">
          <span className="brand__mark">SK<span>.</span></span>
          <span className="brand__name">Swarna Kumar</span>
        </a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="primary-nav" onClick={() => setMenuOpen(!menuOpen)}>
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
        <nav className={`nav ${menuOpen ? 'nav--open' : ''}`} id="primary-nav" aria-label="Primary navigation">
          {navigation.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="nav__contact" href="#contact" onClick={() => setMenuOpen(false)}>Let’s talk <Icon name="diagonal" size={16} /></a>
        </nav>
      </div>
    </header>
  )
}

function Graph() {
  return (
    <svg className="graph" viewBox="0 0 340 128" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="graph-fill" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#a4a1ff" stopOpacity=".38"/><stop offset="1" stopColor="#a4a1ff" stopOpacity="0"/></linearGradient>
      </defs>
      {[22, 52, 82, 112].map(y => <path key={y} d={`M0 ${y}H340`} stroke="#303650" strokeDasharray="3 5"/>)}
      <path d="M0 103 C18 99 25 81 43 86 S68 104 85 79 S109 70 126 72 S151 55 165 61 S186 78 204 52 S228 54 246 39 S270 45 286 26 S315 32 340 9 V128 H0Z" fill="url(#graph-fill)"/>
      <path d="M0 103 C18 99 25 81 43 86 S68 104 85 79 S109 70 126 72 S151 55 165 61 S186 78 204 52 S228 54 246 39 S270 45 286 26 S315 32 340 9" fill="none" stroke="#a4a1ff" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="246" cy="39" r="5" fill="#c8ff72" stroke="#20243e" strokeWidth="3"/>
    </svg>
  )
}

function HeroArtwork() {
  return (
    <div className="art" aria-hidden="true">
      <div className="art__orbit art__orbit--one"/><div className="art__orbit art__orbit--two"/>
      <div className="dashboard">
        <div className="dashboard__bar"><span className="window-dots"><i/><i/><i/></span><span className="dashboard__address">workspace / overview</span><Icon name="grid" size={14}/></div>
        <div className="dashboard__body">
          <div className="dashboard__side"><span className="dashboard__logo"><Icon name="layers" size={18}/></span><Icon name="grid" size={17}/><Icon name="chart" size={17}/><Icon name="code" size={17}/></div>
          <div className="dashboard__main">
            <div className="dashboard__heading"><span>Overview</span><span className="dashboard__filter">Last 7 days ▾</span></div>
            <div className="dashboard__metric"><span>Performance</span><strong>98.6<span>%</span></strong></div>
            <Graph/>
            <div className="dashboard__bottom"><span/><span/><span/></div>
          </div>
        </div>
      </div>
      <div className="float-code"><span className="float-code__icon"><Icon name="code" size={20}/></span><span><small>Built with</small><strong>React + TypeScript</strong></span></div>
      <span className="art__spark art__spark--one">✳</span><span className="art__spark art__spark--two">✦</span>
    </div>
  )
}

function SectionTitle({ eyebrow, title, description }) {
  return <div className="section-title"><p className="eyebrow"><span/> {eyebrow}</p><h2>{title}</h2>{description && <p className="section-title__description">{description}</p>}</div>
}

function ProjectArt({ index }) {
  if (index === 0) return (
    <div className="project-art project-art--flow" aria-hidden="true">
      <div className="mini-board">
        <div className="mini-board__head"><span><Icon name="grid" size={15}/> FlowBoard</span><i/></div>
        <div className="mini-board__columns">
          {['To do', 'In progress', 'Done'].map((name, i) => <div className="mini-column" key={name}><span><i className={`mini-dot mini-dot--${i}`}/>{name}</span>{Array.from({ length: i === 1 ? 2 : 3 }, (_, n) => <div className="mini-task" key={n}><b/><b/><em/></div>)}</div>)}
        </div>
      </div>
    </div>
  )
  return (
    <div className="project-art project-art--pebble" aria-hidden="true">
      <div className="mini-chat">
        <div className="mini-chat__head"><span><Icon name="chat" size={15}/> Pebble</span><i/></div>
        <div className="mini-chat__message mini-chat__message--user">How can I plan my next project?</div>
        <div className="mini-chat__message mini-chat__message--ai"><strong>✳</strong><span><i/><i/><i/></span></div>
        <div className="mini-chat__input">Ask anything <b>↑</b></div>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header/>
      <main id="main">
        <section className="hero" id="home">
          <div className="wrap hero__inner">
            <div className="hero__copy">
              <p className="availability"><span/> Open to frontend opportunities</p>
              <h1>Swarna Kumar<br/>Koppala<span className="accent">.</span></h1>
              <p className="hero__role">Frontend Engineer</p>
              <p className="hero__description">I build responsive, scalable web experiences with React, TypeScript, and Angular. My focus is on thoughtful interfaces and measurable performance.</p>
              <div className="hero__actions">
                <a className="button button--primary" href="#projects">Explore projects <Icon name="arrow" size={19}/></a>
                <a className="button button--secondary" href={`mailto:${profile.email}`}><Icon name="mail" size={18}/> Email me</a>
              </div>
              <p className="hero__location"><Icon name="pin" size={16}/> {profile.location}</p>
            </div>
            <HeroArtwork/>
          </div>
        </section>
        <div className="stats">
          <div className="wrap stats__inner">
            <div><strong>3+ <span>years</span></strong><p>Frontend experience</p></div>
            <div><strong>20<span>%</span></strong><p>Review page performance gain</p></div>
            <div><strong>2</strong><p>Featured personal projects</p></div>
          </div>
        </div>
        <section className="section wrap" id="projects">
          <SectionTitle eyebrow="Selected work" title="Personal projects" description="Independent builds exploring product interfaces, state management, and real-time experiences."/>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.name}>
                <ProjectArt index={index}/>
                <div className="project-card__body">
                  <p className="card-label">{project.tag}</p>
                  <h3>{project.name}</h3>
                  <p className="project-card__description">{project.points[0]}</p>
                  <p className="stack">{project.stack}</p>
                  <details className="project-details">
                    <summary>Project details</summary>
                    <ul>{project.points.slice(1).map(point => <li key={point}>{point}</li>)}</ul>
                  </details>
                  <div className="project-links">
                    <a className="text-link" href={project.live_demo} target="_blank" rel="noreferrer">Visit live demo <Icon name="diagonal" size={17}/></a>
                    <a className="text-link" href={project.github} target="_blank" rel="noreferrer">GitHub <Icon name="diagonal" size={17}/></a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="section section--tinted" id="experience">
          <div className="wrap">
            <SectionTitle eyebrow="Career" title="Professional experience" description="Building enterprise applications and order-management workflows."/>
            <div className="experience-list">
              {experience.map(job => (
                <article className="experience-card" key={job.company}>
                  <div className="experience-card__meta"><p className="card-label">{job.dates}</p><h3>{job.company}</h3><p>{job.role} · {job.location}</p></div>
                  <ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul>
                </article>
              ))}
            </div>
            <h3 className="subheading">Products I’ve worked on</h3>
            <div className="product-grid">
              {products.map(product => <article className="product-card" key={product.name}><p className="card-label">{product.tag}</p><h4>{product.name}</h4><ul className="product-points">{product.points.map(point => <li key={point}>{point}</li>)}</ul><p className="stack">{product.stack}</p></article>)}
            </div>
          </div>
        </section>
        <section className="section wrap" id="skills">
          <SectionTitle eyebrow="Toolbox" title="Technical skills" description="Technologies and practices from my frontend work, projects, and backend exposure."/>
          <div className="skills-grid">
            {skillGroups.map(([title, skills]) => <article className="skill-card" key={title}><h3>{title}</h3><ul>{skills.map(skill => <li key={skill}>{skill}</li>)}</ul></article>)}
          </div>
          <div className="learning">
            <SectionTitle eyebrow="Ongoing learning" title="Currently learning" description="Topics I’m exploring to deepen my understanding of application design and communication."/>
            <div className="product-grid">
              {learningTopics.map(([title, description]) => <article className="product-card" key={title}><h3>{title}</h3><p>{description}</p></article>)}
            </div>
          </div>
        </section>
        <section className="section section--tinted" id="about">
          <div className="wrap">
            <SectionTitle eyebrow="Background" title="About me"/>
            <div className="about-grid">
              <p className="about-copy">I’m a frontend engineer based in Bengaluru, India. I enjoy turning complex business workflows into accessible, responsive interfaces. My experience spans reusable components, API integrations, performance improvements, and production debugging.</p>
              <div className="education"><h3>Education</h3>{education.map(item => <div className="education__item" key={item.title}><span>{item.year}</span><div><strong>{item.title}</strong><p>{item.school}</p></div></div>)}</div>
            </div>
          </div>
        </section>
        <section className="section wrap" id="contact">
          <div className="contact-panel">
            <div><p className="eyebrow"><span/> Contact</p><h2>Let’s build something great.</h2><p>Open to frontend roles and product-focused collaborations.</p></div>
            <div className="contact-panel__links">
              <a className="button button--primary" href={`mailto:${profile.email}`}><Icon name="mail" size={18}/> Email me</a>
              <a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <Icon name="diagonal" size={16}/></a>
              <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">GitHub <Icon name="diagonal" size={16}/></a>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer"><div className="wrap footer__inner"><span>© {currentYear} Swarna Kumar Koppala</span><a href="#home">Back to top ↑</a></div></footer>
    </>
  )
}
