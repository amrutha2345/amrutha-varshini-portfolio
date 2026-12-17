import React, { useMemo, useState } from 'react'
import {
  ArrowUpRight, Github, Linkedin, Mail, Download, Menu, X, Code2,
  Database, Layers3, Terminal, Sparkles, ExternalLink, CheckCircle2,
  ChevronDown, MapPin, BriefcaseBusiness, GraduationCap, Send, Filter
} from 'lucide-react'

const skills = {
  Languages: ['Java', 'Python', 'JavaScript', 'SQL', 'HTML', 'CSS'],
  'Frameworks & Libraries': ['Spring Boot', 'React.js', 'Node.js', 'Express.js', 'Redux', 'TensorFlow', 'Keras'],
  Databases: ['MySQL', 'MongoDB', 'PostgreSQL'],
  'Tools & Concepts': ['Git', 'GitHub', 'Postman', 'VS Code', 'REST APIs', 'OOP', 'DSA', 'SDLC', 'Microservices basics', 'System design basics'],
}

const projects = [
  {
    title: 'Hotel Management System',
    category: 'Full Stack',
    description: 'A full-stack hotel operations application for managing bookings and core hotel workflows.',
    stack: ['Java', 'Spring Boot', 'React.js', 'MySQL'],
    highlight: 'SQL query optimization work reported a 30% improvement.',
    icon: '🏨',
    image: '/images/hotel-management.svg',
    color: 'from-cyan-500/20 to-blue-500/5',
    github: '',
    demo: '',
  },
  {
    title: 'Secure E-Voting Platform',
    category: 'Full Stack',
    description: 'A MERN-based electronic voting application focused on secure user flows and transparent vote handling.',
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    highlight: 'Demonstrates full-stack application design and authentication concepts.',
    icon: '🗳️',
    image: '/images/e-voting.svg',
    color: 'from-violet-500/20 to-fuchsia-500/5',
    github: '',
    demo: '',
  },
  {
    title: 'Breast Cancer Prediction',
    category: 'AI / ML',
    description: 'An image-classification research project using CNN and domain-adaptation techniques.',
    stack: ['Python', 'TensorFlow', 'CNN', 'DANN'],
    highlight: '89% accuracy reported in the project results.',
    icon: '🧬',
    image: '/images/breast-cancer.svg',
    color: 'from-rose-500/20 to-orange-500/5',
    github: '',
    demo: '',
  },


  {
    title: 'Time Table Generator',
    category: 'Full Stack',
    description: 'A scheduling tool designed to generate and manage academic timetables.',
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    highlight: 'Applies full-stack development to a practical scheduling problem.',
    icon: '🗓️',
    image: '/images/timetable.svg',
    color: 'from-sky-500/20 to-indigo-500/5',
    github: '',
    demo: '',
  },




  {
    title: 'Smart Gas Leakage Detector',
    category: 'IoT',
    description: 'An Arduino-based prototype designed to detect potential gas leakage and alert users.',
    stack: ['Arduino', 'Sensors', 'IoT'],
    highlight: 'Connects embedded hardware with a practical safety use case.',
    icon: '🛠️',
    color: 'from-red-500/20 to-orange-500/5',
    image: '/images/gas-leakage.svg',
    github: '',
    demo: '',
  },
  {
    title: 'Library Management System (STUDY HUB)',
    category: 'Application',
    description: 'A STUDY HUB application created around library management. Add the confirmed feature list and technology stack before publishing.',
    stack: ['STUDY HUB', 'Library Management'],
    highlight: 'Project details are kept editable until the exact implementation details are confirmed.',
    icon: '📚',
    color: 'from-amber-500/20 to-yellow-500/5',
    image: '/images/study-hub.svg',
    github: '',
    demo: '',
  },
]

const categories = ['All', 'Full Stack', 'AI / ML', 'IoT', 'Application']

function SectionHeading({ eyebrow, title, note }) {
  return <div className="section-heading">
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {note && <p>{note}</p>}
  </div>
}

function App() {
  const [active, setActive] = useState('All')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const filtered = useMemo(() => active === 'All' ? projects : projects.filter(p => p.category === active), [active])

  const nav = [
    ['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'],
    ['Education', '#education'], ['Contact', '#contact']
  ]

  const closeMenu = () => { setMobileOpen(false); setMenuOpen(false) }

  return <div className="min-h-screen overflow-hidden">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="site-header">
      <a href="#home" className="brand" onClick={closeMenu}><span className="brand-mark">AV</span><span>AMRUTHA<span className="brand-muted">.DEV</span></span></a>
      <nav className={`${mobileOpen ? 'nav-open' : ''}`}>
        {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
      </nav>
      <button className="mobile-toggle" aria-label="Toggle navigation" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X/> : <Menu/>}</button>
    </header>

    <main>
      <section id="home" className="hero section-wrap">
        <div className="hero-copy">
          <div className="availability"><span className="pulse-dot" /> AVAILABLE FOR ENTRY-LEVEL SOFTWARE & IT ROLES</div>
          <p className="hero-kicker">HELLO, I'M</p>
          <h1>Gadipudi<br/><span>Amrutha Varshini.</span></h1>
          <h2 className="hero-role">Computer Science Graduate <span className="role-divider">·</span> Aspiring Software Engineer</h2>
          <p className="hero-description">I’m an entry-level software developer with a foundation in Java, Python, web technologies, and databases. I enjoy building practical applications, learning new tools, and turning clearly defined problems into reliable solutions.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button button-secondary" href="/Amrutha-Varshini-Resume.pdf" download><Download size={16}/> Download resume</a>
          </div>
          <div className="hero-socials">
            <a href="https://www.linkedin.com/in/gadipudi-amrutha-varshini-0529142ab/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a>
            <a href="https://github.com/amrutha2345" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a>
            <a href="mailto:varshinia265@gmail.com" aria-label="Email"><Mail size={18}/></a>
            <span className="social-line"/>
            <span className="social-caption">HYDERABAD, INDIA</span>
          </div>
        </div>
        <div className="hero-visual portrait-visual">
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
          <div className="portrait-frame">
            <img src="/images/gadipudi-amrutha-varshini-transparent.png" alt="Gadipudi Amrutha Varshini profile portrait" className="profile-photo" />
            <div className="portrait-caption"><span className="pulse-dot"/> GADIPUDI GADIPUDI AMRUTHA VARSHINI <small>SOFTWARE DEVELOPER</small></div>
          </div>
          <div className="floating-chip chip-top"><Code2 size={16}/> Clean code</div>
          <div className="floating-chip chip-bottom"><Sparkles size={16}/> Curious by nature</div>
          <div className="hero-glow"/>
        </div>
        <a className="scroll-cue" href="#about"><span/> SCROLL TO EXPLORE <ChevronDown size={14}/></a>
      </section>

      <section id="about" className="section-wrap content-section">
        <SectionHeading eyebrow="01 / ABOUT ME" title="A little about my journey." note="A curious builder who enjoys turning ideas into useful, working products."/>
        <div className="about-grid">
          <div className="about-main panel">
            <div className="about-icon"><Sparkles size={22}/></div>
            <h3>Building with purpose.<br/><span>Learning without limits.</span></h3>
            <p>I'm a Computer Science graduate from Malla Reddy University, Telangana. I enjoy working across the software development lifecycle — understanding a problem, designing a solution, building it, and improving it through testing and iteration.</p>
            <p>My interests span full-stack development, backend engineering, databases, and applied machine learning. I'm looking for an opportunity where I can contribute, learn from experienced teams, and grow as an engineer.</p>
            <div className="about-tags"><span>Problem solver</span><span>Team collaborator</span><span>Continuous learner</span></div>
          </div>
          <div className="about-side">
            <div className="stat-card panel"><span className="stat-label">ACADEMIC SCORE</span><strong>8.8<span>/10</span></strong><small>CGPA · B.Tech CSE</small></div>
            <div className="stat-card panel"><span className="stat-label">PROJECTS</span><strong>06</strong><small>Selected software & IoT projects</small></div>
            <div className="stat-card panel"><span className="stat-label">LOCATION</span><strong className="location-value"><MapPin size={19}/> Hyderabad</strong><small>Telangana, India</small></div>
          </div>
        </div>
      </section>

      <section id="skills" className="section-wrap content-section">
        <SectionHeading eyebrow="02 / TOOLKIT" title="Technologies I work with." note="A growing toolkit for building reliable applications and exploring new ideas."/>
        <div className="skills-grid">
          {Object.entries(skills).map(([group, items], i) => <div className="skill-card panel" key={group}>
            <div className="skill-card-head"><span className="skill-icon">{i === 0 ? <Terminal/> : i === 1 ? <Layers3/> : i === 2 ? <Database/> : <Code2/>}</span><span className="skill-index">0{i+1}</span></div>
            <h3>{group}</h3>
            <div className="skill-pills">{items.map(item => <span key={item}>{item}</span>)}</div>
          </div>)}
        </div>
      </section>

      <section id="projects" className="section-wrap content-section">
        <SectionHeading eyebrow="03 / SELECTED WORK" title="Projects built to solve problems." note="Six selected projects demonstrating application development, machine learning, scheduling, library workflows, and IoT."/>
        <div className="project-toolbar"><div className="project-count"><span>{String(filtered.length).padStart(2, '0')}</span> PROJECTS SHOWN</div><div className="filters"><Filter size={15}/>{categories.map(c => <button key={c} onClick={() => setActive(c)} className={active === c ? 'filter-active' : ''}>{c}</button>)}</div></div>
        <div className="projects-grid">
          {filtered.map((p, i) => <article className="project-card panel" key={p.title}>
            <div className={`project-art bg-gradient-to-br ${p.color}`}><img className="project-image" src={p.image} alt={`${p.title} illustration`} /><span className="project-number">PROJECT / {String(projects.indexOf(p)+1).padStart(2,'0')}</span></div>
            <div className="project-content">
              <div className="project-meta"><span>{p.category}</span><span>{String(projects.indexOf(p)+1).padStart(2,'0')}</span></div>
              <h3>{p.title}</h3><p>{p.description}</p>
              <div className="project-stack">{p.stack.map(s => <span key={s}>{s}</span>)}</div>
              <div className="project-highlight"><CheckCircle2 size={15}/><span>{p.highlight}</span></div>
              <div className="project-links">
                {p.github ? <a href={p.github} target="_blank" rel="noreferrer">Source code <Github size={15}/></a> : <span className="link-placeholder"><Github size={15}/> Add GitHub URL</span>}
                {p.demo ? <a href={p.demo} target="_blank" rel="noreferrer">Live demo <ExternalLink size={15}/></a> : <span className="link-placeholder"><ExternalLink size={15}/> Add demo URL</span>}
              </div>
            </div>
          </article>)}
        </div>
        <p className="project-note">Project summaries highlight the purpose and technologies used. Repository links and live demonstrations can be added when they are ready to share.</p>
      </section>

      <section id="education" className="section-wrap content-section">
        <SectionHeading eyebrow="04 / EDUCATION" title="The foundation." note="Academic background and continuous growth."/>
        <div className="education-card panel">
          <div className="education-icon"><GraduationCap size={26}/></div>
          <div className="education-info"><span className="education-date">MAY 2026</span><h3>Bachelor of Technology — Computer Science & Engineering</h3><p>Malla Reddy University · Telangana, India</p><div className="education-tags"><span>B.Tech CSE</span><span>CGPA: 8.8 / 10</span><span>Graduated</span></div></div>
          <div className="education-mark">B.TECH</div>
        </div>
        <div className="growth-strip"><span className="growth-dot"/><p><strong>Currently growing:</strong> strengthening problem-solving, backend development, database design, and practical software engineering skills.</p></div>
      </section>

      <section id="contact" className="section-wrap content-section contact-section">
        <div className="contact-panel">
          <div className="contact-orb"/>
          <div className="contact-copy"><span className="eyebrow">05 / GET IN TOUCH</span><h2>Have a role<br/>or idea in mind?</h2><p>I'm open to entry-level opportunities across software development, full-stack, Java, backend, and IT roles. Let's connect.</p>
            <a className="button button-primary" href="mailto:varshinia265@gmail.com">Say hello <Send size={16}/></a>
          </div>
          <div className="contact-details">
            <a href="mailto:varshinia265@gmail.com"><span className="contact-detail-icon"><Mail/></span><span><small>EMAIL</small><strong>varshinia265@gmail.com</strong></span><ArrowUpRight/></a>
            <a href="https://www.linkedin.com/in/gadipudi-amrutha-varshini-0529142ab/" target="_blank" rel="noreferrer"><span className="contact-detail-icon"><Linkedin/></span><span><small>LINKEDIN</small><strong>View LinkedIn profile</strong></span><ArrowUpRight/></a>
            <a href="https://github.com/amrutha2345" target="_blank" rel="noreferrer"><span className="contact-detail-icon"><Github/></span><span><small>GITHUB</small><strong>View GitHub profile</strong></span><ArrowUpRight/></a>
            <div className="contact-location"><MapPin size={16}/> Hyderabad, Telangana, India</div>
          </div>
        </div>
      </section>
    </main>

    <footer className="site-footer section-wrap"><a href="#home" className="brand"><span className="brand-mark">AV</span><span>AMRUTHA<span className="brand-muted">.DEV</span></span></a><p>Portfolio of Gadipudi Amrutha Varshini. © {new Date().getFullYear()} Gadipudi Amrutha Varshini.</p><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
  </div>
}

export default App
