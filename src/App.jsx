import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  Code2,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  X,
} from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { SiLeetcode } from 'react-icons/si'
import './App.css'

const profile = {
  name: 'Ankit Gupta',
  email: 'ag6601174@gmail.com',
  github: 'https://github.com/ankit012s',
  linkedin: 'https://www.linkedin.com/in/ankit-gupta-8980ab342/',
  leetcode: 'https://leetcode.com/u/ankit_012s/',
}

const navItems = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Experience', 'experience'],
  ['Contact', 'contact'],
]

const skills = {
  Languages: ['Java', 'C'],
  Frontend: ['HTML', 'CSS', 'React'],
  Backend: ['Spring Boot', 'Spring Security', 'REST APIs', 'JWT'],
  Database: ['MySQL'],
  Tools: ['Git', 'GitHub', 'VS Code'],
  Core: ['Data Structures', 'Algorithms', 'OOP', 'Problem Solving'],
}

const projects = [
  {
    title: 'Full-Stack Food Ordering',
    label: 'Featured project',
    description:
      'A complete food ordering platform with restaurant discovery, secure checkout, cart management, and order history.',
    tech: ['React', 'Spring Boot', 'Spring Security', 'JWT', 'JPA', 'MySQL'],
    features: ['Menu discovery', 'Cart & orders', 'JWT authentication', 'Test checkout'],
    variant: 'food',
  },
  {
    title: 'Ludo Game',
    label: 'In progress',
    description:
      'A multiplayer board game featuring interactive dice movement, turn handling, game rules, and a surprise-box mechanic.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    features: ['Four-player play', 'Dice movement', 'Winning rules', 'Surprise Box'],
    variant: 'ludo',
  },
]

const timeline = [
  {
    period: '2024 - 2025',
    role: 'Java & Data Structures & Algorithms',
    company: 'Technical Learning',
    detail: 'Building strong problem-solving fundamentals through Java, OOP, and algorithmic practice.',
  },
  {
    period: '2023 - 2024',
    role: 'C Programming',
    company: 'Technical Learning',
    detail: 'Developed a foundation in programming, memory concepts, and structured problem solving.',
  },
]

const titles = ['Software Developer', 'Full-Stack Developer', 'Java & DSA Enthusiast', 'Problem Solver']

function revealProps(reducedMotion) {
  return {
    initial: reducedMotion ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.55, ease: [0.25, 1, 0.5, 1] },
  }
}

function Typewriter() {
  const [titleIndex, setTitleIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const fullText = titles[titleIndex]
    const delay = deleting ? 35 : text === fullText ? 1400 : 72
    const timer = window.setTimeout(() => {
      if (!deleting && text === fullText) {
        setDeleting(true)
      } else if (deleting && text === '') {
        setDeleting(false)
        setTitleIndex((current) => (current + 1) % titles.length)
      } else {
        setText(fullText.slice(0, text.length + (deleting ? -1 : 1)))
      }
    }, delay)
    return () => window.clearTimeout(timer)
  }, [text, deleting, titleIndex])

  return (
    <span className="typewriter" aria-label={titles[titleIndex]}>
      {text}<span className="cursor">|</span>
    </span>
  )
}

function CountUp({ end, suffix = '' }) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      let frame
      const start = performance.now()
      const duration = 1100
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1)
        setValue(Math.round(end * (1 - Math.pow(1 - progress, 3))))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
      observer.disconnect()
      return () => cancelAnimationFrame(frame)
    })
    const element = document.querySelector(`[data-count="${end}"]`)
    if (element) observer.observe(element)
    return () => observer.disconnect()
  }, [end])

  return <strong data-count={end}>{value}{suffix}</strong>
}

function ProjectPreview({ variant }) {
  if (variant === 'ludo') {
    return (
      <div className="project-preview ludo-preview" aria-label="Ludo game interface preview">
        <div className="preview-bar"><span /><span /><span /></div>
        <div className="ludo-board">
          {[...Array(16)].map((_, index) => <i key={index} className={`tile tile-${index % 4}`} />)}
          <div className="ludo-dice">6</div>
        </div>
      </div>
    )
  }

  return (
    <div className="project-preview food-preview" aria-label="Food ordering interface preview">
      <div className="preview-bar"><span /><span /><span /></div>
      <div className="food-sidebar">
        <b>flavor<span>.</span></b>
        <i /><i /><i />
      </div>
      <div className="food-content">
        <div className="search-bar">Search restaurants</div>
        <div className="food-grid">
          {[0, 1, 2].map((item) => (
            <div className="dish-card" key={item}>
              <div className={`dish dish-${item}`} />
              <div className="dish-line" />
              <div className="dish-line short" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function App() {
  const reducedMotion = useReducedMotion()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [formStatus, setFormStatus] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const close = () => setMenuOpen(false)
    window.addEventListener('resize', close)
    return () => window.removeEventListener('resize', close)
  }, [menuOpen])

  const downloadResume = () => {
    const resume = `ANKIT GUPTA
Software Developer | Full-Stack Development | Java & DSA

Contact
Email: ${profile.email}
GitHub: ${profile.github}
LinkedIn: ${profile.linkedin}
LeetCode: ${profile.leetcode}

Education
B.Tech - Information Technology
Dr. A.P.J. Abdul Kalam Technical University (AKTU), Uttar Pradesh
Bansal Institute of Engineering & Technology, Lucknow

Technical Skills
Java, C, HTML, CSS, React, Spring Boot, Spring Security, REST APIs,
JWT Authentication, Spring Data JPA, MySQL, Git, GitHub, VS Code

Projects
Full-Stack Food Ordering Application
- React, Spring Boot, Spring Security, JWT, Spring Data JPA, MySQL
- Restaurant discovery, menu browsing, cart, orders, authentication, and checkout

Ludo Game
- React, Node.js, Express.js, MongoDB
- Interactive board, dice-based movement, turn and winning rules

Achievements
- Solved 150+ problems on LeetCode
`
    const url = URL.createObjectURL(new Blob([resume], { type: 'text/plain' }))
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'Ankit-Gupta-Resume.txt'
    anchor.click()
    URL.revokeObjectURL(url)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = data.get('name').trim()
    const email = data.get('email').trim()
    const message = data.get('message').trim()
    if (!name || !email || !message) {
      setFormStatus('Please complete every field.')
      return
    }
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`)
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`)
    setFormStatus('Opening your email app...')
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  const tiltCard = (event) => {
    if (reducedMotion) return
    const card = event.currentTarget
    const rect = card.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    card.style.transform = `perspective(1000px) rotateX(${-y * 5}deg) rotateY(${x * 7}deg) translateY(-4px)`
  }

  const resetTilt = (event) => {
    event.currentTarget.style.transform = ''
  }

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className={`nav-wrap ${scrolled ? 'nav-scrolled' : ''}`}>
        <nav className="nav container" aria-label="Primary navigation">
          <a className="brand" href="#home" aria-label="Ankit Gupta, home">
            <span>AG</span>
            <b>Ankit Gupta</b>
          </a>
          <button
            className="menu-button"
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
          <div className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
            {navItems.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
          </div>
        </nav>
      </header>

      <main>
        <section className="hero section container" id="home">
          <motion.div className="hero-copy" {...revealProps(reducedMotion)} >
            <div className="eyebrow"><span /> Available for opportunities</div>
            <h1>Hi, I'm <span>Ankit Gupta</span></h1>
            <h2><Typewriter /></h2>
            <p className="hero-description">
              I build scalable web applications, solve challenging problems, and turn ideas into practical digital solutions.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore My Projects <ArrowRight size={17} />
              </a>
              <button className="button button-secondary" type="button" onClick={downloadResume}>
                <Download size={17} /> Download Resume
              </button>
            </div>
            <div className="social-row" aria-label="Social links">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
              <a href={profile.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode"><SiLeetcode /></a>
              <a href={`mailto:${profile.email}`} aria-label="Email"><Mail /></a>
            </div>
          </motion.div>

          <motion.div
            className="portrait-wrap"
            initial={reducedMotion ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1, y: reducedMotion ? 0 : [0, -8, 0] }}
            transition={{ opacity: { duration: 0.7 }, scale: { duration: 0.7 }, y: { duration: 6, repeat: Infinity, ease: 'easeInOut' } }}
          >
            <div className="portrait-ring">
              <div className="portrait">
                <div className="code-window">
                  <div className="code-head"><i /><i /><i /></div>
                  <div className="code-lines">
                    <span><b>class</b> Developer {'{'}</span>
                    <span>&nbsp;&nbsp;String name = <em>"Ankit"</em>;</span>
                    <span>&nbsp;&nbsp;Skills skills = <em>fullStack</em>; </span>
                    <span>{'}'}</span>
                  </div>
                </div>
                <div className="portrait-badge"><Code2 size={19} /><span>Open to work</span></div>
              </div>
            </div>
          </motion.div>
        </section>

        <section className="section container" id="about">
          <motion.div className="section-heading" {...revealProps(reducedMotion)}>
            <span>01 / About</span>
            <h2>A Little About Me</h2>
          </motion.div>
          <div className="about-grid">
            <motion.div className="about-copy glass-card" {...revealProps(reducedMotion)}>
              <p>
                I'm a B.Tech Information Technology student at <strong>Dr. A.P.J. Abdul Kalam Technical University (AKTU)</strong>,
                with a strong interest in software engineering, full-stack development, and data structures & algorithms.
              </p>
              <p>
                I enjoy developing real-world applications, exploring backend technologies, and continuously improving my problem-solving skills.
              </p>
            </motion.div>
            <div className="stats-grid">
              {[
                ['150+', 'LeetCode Problems'],
                ['Java', 'DSA'],
                ['Full-Stack', 'Development'],
                ['B.Tech', 'Information Technology'],
              ].map(([value, label], index) => (
                <motion.div className="stat-card glass-card" key={label} {...revealProps(reducedMotion)} transition={{ ...revealProps(reducedMotion).transition, delay: index * 0.07 }}>
                  {value.endsWith('+') ? <CountUp end={150} suffix="+" /> : <strong>{value}</strong>}
                  <span>{label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="section container" id="skills">
          <motion.div className="section-heading" {...revealProps(reducedMotion)}>
            <span>02 / Skills</span>
            <h2>Technical Toolkit</h2>
          </motion.div>
          <div className="skills-grid">
            {Object.entries(skills).map(([category, items], index) => (
              <motion.article className="skill-card glass-card" key={category} {...revealProps(reducedMotion)} transition={{ ...revealProps(reducedMotion).transition, delay: index * 0.05 }}>
                <div className="skill-category">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{category}</h3>
                </div>
                <div className="skill-tags">
                  {items.map((item) => <span key={item}>{item}</span>)}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section container" id="projects">
          <motion.div className="section-heading" {...revealProps(reducedMotion)}>
            <span>03 / Projects</span>
            <h2>Featured Work</h2>
          </motion.div>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <motion.article
                className="project-card glass-card"
                key={project.title}
                {...revealProps(reducedMotion)}
                transition={{ ...revealProps(reducedMotion).transition, delay: index * 0.1 }}
                onMouseMove={tiltCard}
                onMouseLeave={resetTilt}
              >
                <ProjectPreview variant={project.variant} />
                <div className="project-body">
                  <div className="project-label"><span /> {project.label}</div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-features">
                    {project.features.map((feature) => <span key={feature}>{feature}</span>)}
                  </div>
                  <div className="project-tech">
                    {project.tech.map((tech) => <span key={tech}>{tech}</span>)}
                  </div>
                  <div className="project-actions">
                    <span className="button button-disabled" title="Add the deployed URL">Live Demo <ExternalLink size={15} /></span>
                    <span className="button button-disabled" title="Add the repository URL">GitHub <FaGithub size={15} /></span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section container" id="experience">
          <motion.div className="section-heading" {...revealProps(reducedMotion)}>
            <span>04 / Experience</span>
            <h2>Learning Journey</h2>
          </motion.div>
          <div className="experience-layout">
            <motion.article className="experience-card glass-card" {...revealProps(reducedMotion)}>
              <div className="experience-icon"><BriefcaseBusiness /></div>
              <div>
                <span className="period">Internship</span>
                <h3>Data Science Using Python</h3>
                <p>UPTEC Computer Consultancy Ltd.</p>
              </div>
            </motion.article>
            <motion.article className="experience-card glass-card" {...revealProps(reducedMotion)}>
              <div className="experience-icon"><BriefcaseBusiness /></div>
              <div>
                <span className="period">Trainee</span>
                <h3>Frontend Developer Trainee</h3>
                <p>Bansal Institute of Engineering & Technology / Digital learning program</p>
              </div>
            </motion.article>
            <motion.div className="timeline" {...revealProps(reducedMotion)}>
              {timeline.map((item) => (
                <div className="timeline-item" key={item.role}>
                  <div className="timeline-dot" />
                  <span>{item.period}</span>
                  <h3>{item.role}</h3>
                  <p className="timeline-company">{item.company}</p>
                  <p>{item.detail}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="section container" id="education">
          <motion.div className="section-heading" {...revealProps(reducedMotion)}>
            <span>05 / Education</span>
            <h2>Academic Background</h2>
          </motion.div>
          <div className="education-grid">
            <motion.article className="education-card glass-card" {...revealProps(reducedMotion)}>
              <div className="education-icon"><GraduationCap /></div>
              <div>
                <span>Bachelor's Degree</span>
                <h3>B.Tech - Information Technology</h3>
                <p>Dr. A.P.J. Abdul Kalam Technical University (AKTU)</p>
                <small>Bansal Institute of Engineering & Technology, Lucknow</small>
              </div>
            </motion.article>
            <motion.article className="achievement-card glass-card" {...revealProps(reducedMotion)}>
              <Award />
              <div>
                <span>Key Achievement</span>
                <h3>150+ LeetCode problems solved</h3>
                <p>Consistent practice across data structures and algorithms.</p>
              </div>
            </motion.article>
          </div>
        </section>

        <section className="section container" id="contact">
          <motion.div className="contact-panel" {...revealProps(reducedMotion)}>
            <div className="contact-copy">
              <span className="contact-kicker">06 / Contact</span>
              <h2>Let's Build Something Great Together.</h2>
              <p>
                I'm always interested in discussing software engineering, development opportunities, and exciting projects.
              </p>
              <div className="contact-details">
                <a href={`mailto:${profile.email}`}><Mail /> <span><small>Email</small>{profile.email}</span></a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer"><FaLinkedin /> <span><small>LinkedIn</small>ankit-gupta</span></a>
                <a href={profile.github} target="_blank" rel="noreferrer"><FaGithub /> <span><small>GitHub</small>ankit012s</span></a>
                <span><MapPin /> <span><small>Location</small>Lucknow, Uttar Pradesh</span></span>
              </div>
            </div>
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <label>
                <span>Name</span>
                <input name="name" type="text" placeholder="Your name" autoComplete="name" />
              </label>
              <label>
                <span>Email</span>
                <input name="email" type="email" placeholder="you@example.com" autoComplete="email" />
              </label>
              <label>
                <span>Message</span>
                <textarea name="message" rows="5" placeholder="Tell me about your project or opportunity..." />
              </label>
              <button className="button button-primary" type="submit">Send Message <ArrowRight size={17} /></button>
              <p className="form-status" role="status">{formStatus}</p>
            </form>
          </motion.div>
        </section>
      </main>

      <footer>
        <div className="container footer-inner">
          <a className="brand" href="#home"><span>AG</span><b>Ankit Gupta</b></a>
          <p>Designed and built with React.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
