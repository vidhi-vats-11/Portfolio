import { useEffect, useRef, useState } from 'react'
import HeroBackground from './HeroBackground'

export default function Hero() {
  const [resumeMenuOpen, setResumeMenuOpen] = useState(false)
  const resumeMenuRef = useRef(null)

  useEffect(() => {
    if (!resumeMenuOpen) return

    function handleClickOutside(event) {
      if (resumeMenuRef.current && !resumeMenuRef.current.contains(event.target)) {
        setResumeMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [resumeMenuOpen])

  return (
    <section id="home" className="hero">
      <HeroBackground />
      <div className="hero-content">
        <p className="greeting hero-in hero-in-1">Hello, I'm</p>
        <h1 className="hero-in hero-in-2">
          <span className="gradient-text">Vidhi Vats</span>
        </h1>
        <p className="role hero-in hero-in-3">Software Engineer | Backend &amp; Full-Stack | Available Immediately</p>
        <p className="subtitle hero-in hero-in-4">I build backends that hold up in production — Node.js, Express, Python and Django, with PostgreSQL, Redis and RabbitMQ behind them. Open to full-time and internship roles.</p>
        <div className="cta-buttons hero-in hero-in-5">
          <a href="#projects" className="btn btn-primary btn-shine">View My Projects</a>
          <a href="#contact" className="btn btn-secondary">Get In Touch</a>
          <div className="resume-menu" ref={resumeMenuRef}>
            <button
              type="button"
              className="btn btn-secondary"
              aria-haspopup="true"
              aria-expanded={resumeMenuOpen}
              onClick={() => setResumeMenuOpen((open) => !open)}
            >
              Resume
            </button>
            {resumeMenuOpen && (
              <div className="resume-menu-dropdown">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="resume-menu-item"
                  onClick={() => setResumeMenuOpen(false)}
                >
                  View Resume
                </a>
                <a
                  href="/resume.pdf"
                  download="Vidhi Vats - Backend Engineer Resume.pdf"
                  className="resume-menu-item"
                  onClick={() => setResumeMenuOpen(false)}
                >
                  Download Resume
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
      <a href="#experience" className="scroll-cue" aria-label="Scroll down">
        <span className="scroll-cue-mouse">
          <span className="scroll-cue-dot"></span>
        </span>
      </a>
    </section>
  )
}
