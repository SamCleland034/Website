import { useEffect, useState } from 'react';
import './App.css';
import {
  IconLinkedIn as FaLinkedin,
  IconGitHub as FaGithub,
  IconMail as FaEnvelope,
  IconDownload as FaDownload,
  IconSun as FaSun,
  IconMoon as FaMoon,
  IconMenu as FaBars,
  IconClose as FaTimes,
  IconArrowRight as FaArrowRight,
  IconExternal as FaExternalLinkAlt,
  IconCopy as FaCopy,
  IconCheck as FaCheck,
  IconMapPin as FaMapMarkerAlt,
} from './components/Icons.js';
import { Route, Routes, Link, useLocation, useNavigate } from 'react-router-dom';
import Projects from './projects.js';
import profilePic from './me.jpeg';
import { Reveal } from './Reveal.js';
import { useTheme } from './useTheme.js';
import {
  profile,
  highlights,
  focusAreas,
  experience,
  competitions,
  education,
  skillGroups,
  projects,
} from './data/portfolioData.js';

function ScrollManager() {
  const { pathname, state } = useLocation();

  useEffect(() => {
    if (state?.scrollTo) {
      const target = document.getElementById(state.scrollTo);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, state]);

  return null;
}

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [theme, toggleTheme] = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = path => location.pathname === path;

  const handleSectionClick = sectionId => {
    setMenuOpen(false);
    if (location.pathname === '/') {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      navigate('/', { state: { scrollTo: sectionId } });
    }
  };

  return (
    <header className="navbar-wrap">
      <div className="scroll-progress" aria-hidden="true" />
      <nav className="navbar" aria-label="Primary">
        <Link to="/" viewTransition className="nav-brand" onClick={() => setMenuOpen(false)}>
          <span className="nav-brand-name">{profile.name}</span>
          <span className="nav-brand-divider" aria-hidden="true">/</span>
          <span className="nav-brand-role">AI &amp; FinTech</span>
        </Link>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <Link
            to="/projects"
            viewTransition
            className={`nav-link ${isActive('/projects') ? 'active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            Projects
          </Link>
          <button
            type="button"
            className="nav-link"
            onClick={() => handleSectionClick('experience')}
          >
            Experience
          </button>
          <button
            type="button"
            className="nav-link"
            onClick={() => handleSectionClick('education')}
          >
            Education
          </button>
          <button
            type="button"
            className="nav-link"
            onClick={() => handleSectionClick('skills')}
          >
            Skills
          </button>
          <button
            type="button"
            className="nav-link"
            onClick={() => handleSectionClick('contact')}
          >
            Contact
          </button>
        </div>

        <div className="nav-right">
          <a
            href={process.env.PUBLIC_URL + profile.resumeFile}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-resume-btn"
          >
            Resume
          </a>
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <FaSun /> : <FaMoon />}
          </button>
          <button
            type="button"
            className="nav-toggle"
            onClick={() => setMenuOpen(o => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>
    </header>
  );
}

function HomePage() {
  const [copied, setCopied] = useState(false);
  const featuredProjects = projects.filter(p => p.featured);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <main className="home-container">
      {/* ── Hero ── */}
      <section className="hero-section">
        <div className="page-shell">
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="availability-row">
                <span className="availability-badge">
                  <span className="status-dot" aria-hidden="true"></span>
                  {profile.availability}
                </span>
              </div>

              <h1 className="hero-title">{profile.name}</h1>
              <p className="hero-role">{profile.role}</p>
              <p className="hero-summary">{profile.summary}</p>

              <div className="hero-actions">
                <a
                  href={process.env.PUBLIC_URL + profile.resumeFile}
                  download
                  className="btn btn-primary"
                >
                  <FaDownload aria-hidden="true" />
                  Download Resume
                </a>
                <Link to="/projects" className="btn btn-secondary">
                  View All Projects
                  <FaArrowRight className="btn-arrow" aria-hidden="true" />
                </Link>
              </div>

              <div className="hero-meta-links">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="meta-link-btn"
                  title="Copy email address"
                >
                  {copied ? <FaCheck className="copied-icon" /> : <FaCopy />}
                  <span>{copied ? 'Copied email' : profile.email}</span>
                </button>
                <span className="meta-sep" aria-hidden="true">·</span>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="meta-link"
                >
                  <FaLinkedin aria-hidden="true" /> LinkedIn
                </a>
                <span className="meta-sep" aria-hidden="true">·</span>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="meta-link"
                >
                  <FaGithub aria-hidden="true" /> GitHub
                </a>
                <span className="meta-sep" aria-hidden="true">·</span>
                <a
                  href={profile.tradingPortfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="meta-link"
                >
                  <FaExternalLinkAlt aria-hidden="true" /> Trading Portfolio
                </a>
              </div>
            </div>

            <div className="hero-portrait-col">
              <div className="portrait-frame">
                <img
                  src={profilePic}
                  alt="Sam Cleland"
                  className="profile-image"
                />
                <div className="portrait-caption">
                  <FaMapMarkerAlt aria-hidden="true" />
                  <span>{profile.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* ── Executive Highlights Strip ── */}
          <div className="highlights-strip" aria-label="Key credentials">
            {highlights.map(item => (
              <div key={item.label} className="highlight-item">
                <span className="highlight-label">{item.label}</span>
                <span className="highlight-value">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="page-shell content-stack">
        {/* ── 01 / Core Focus ── */}
        <Reveal as="section" className="content-section" id="focus">
          <div className="section-header">
            <span className="section-eyebrow">01 / Focus</span>
            <h2 className="section-title">Where I Create Impact</h2>
          </div>
          <div className="focus-grid">
            {focusAreas.map((area, idx) => (
              <Reveal key={area.key} delay={idx * 70} className="focus-card">
                <span className="focus-index">{area.eyebrow}</span>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* ── 02 / Selected Projects ── */}
        <Reveal as="section" className="content-section" id="selected-work">
          <div className="section-header section-header-row">
            <div>
              <span className="section-eyebrow">02 / Selected Work</span>
              <h2 className="section-title">Featured Projects</h2>
            </div>
            <Link to="/projects" className="section-action-link">
              View all {projects.length} projects <FaArrowRight aria-hidden="true" />
            </Link>
          </div>

          <div className="featured-grid">
            {featuredProjects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 80} className="project-card">
                <div className="project-card-top">
                  <span className="project-category">{project.category}</span>
                  <span className="project-outcome">{project.outcome}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map(tag => (
                    <span key={tag} className="project-tag">{tag}</span>
                  ))}
                </div>
                <div className="project-card-links">
                  {project.demoLink && (
                    <a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="demo-link"
                    >
                      <FaExternalLinkAlt aria-hidden="true" /> Live Demo
                    </a>
                  )}
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaGithub aria-hidden="true" /> Source Code
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* ── 03 / Experience ── */}
        <Reveal as="section" className="content-section" id="experience">
          <div className="section-header">
            <span className="section-eyebrow">03 / Experience</span>
            <h2 className="section-title">Professional Background</h2>
          </div>

          <div className="timeline-list">
            {experience.map((item, idx) => (
              <Reveal key={item.organization} delay={idx * 70} className="timeline-item">
                <div className="timeline-meta">
                  <span className="timeline-period">{item.period}</span>
                  <span className="timeline-context">{item.context}</span>
                </div>
                <div className="timeline-body">
                  <h3>{item.role}</h3>
                  <p className="timeline-org">{item.organization}</p>
                  <ul className="timeline-bullets">
                    {item.bullets.map(bullet => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* ── 04 / Competitions & Sprints ── */}
        <Reveal as="section" className="content-section" id="recognition">
          <div className="section-header">
            <span className="section-eyebrow">04 / Sprints &amp; Competitions</span>
            <h2 className="section-title">Applied Delivery &amp; Recognition</h2>
          </div>

          <div className="two-col-grid">
            {competitions.map((comp, idx) => (
              <Reveal key={comp.title} delay={idx * 80} className="editorial-card">
                <div className="card-meta-row">
                  <span className="mono-meta">{comp.period}</span>
                  <span className="outcome-pill">{comp.badge}</span>
                </div>
                <h3>{comp.title}</h3>
                <p>{comp.description}</p>
                <div className="card-footer-row">
                  <div className="project-tags compact">
                    {comp.tags.map(tag => (
                      <span key={tag} className="project-tag">{tag}</span>
                    ))}
                  </div>
                  {comp.link && (
                    <a
                      href={comp.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-code-link"
                    >
                      <FaGithub aria-hidden="true" /> Code
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* ── 05 / Education ── */}
        <Reveal as="section" className="content-section" id="education">
          <div className="section-header">
            <span className="section-eyebrow">05 / Education</span>
            <h2 className="section-title">Academic Foundation</h2>
          </div>

          <div className="two-col-grid">
            {education.map((edu, idx) => (
              <Reveal key={edu.school} delay={idx * 80} className="editorial-card">
                <div className="card-meta-row">
                  <span className="mono-meta">{edu.period}</span>
                  <span className="outcome-pill">{edu.meta}</span>
                </div>
                <h3>{edu.degree}</h3>
                <p className="edu-school">{edu.school}</p>
                <ul className="timeline-bullets">
                  {edu.highlights.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* ── 06 / Technical Skills ── */}
        <Reveal as="section" className="content-section" id="skills">
          <div className="section-header">
            <span className="section-eyebrow">06 / Capabilities</span>
            <h2 className="section-title">Technical Stack</h2>
          </div>

          <div className="skills-grid">
            {skillGroups.map(group => (
              <div key={group.key} className="skill-group-card">
                <span className="skill-group-label">{group.label}</span>
                <div className="skills-container">
                  {group.skills.map(skill => (
                    <span key={skill} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* ── Contact Band ── */}
        <Reveal as="section" className="contact-band" id="contact">
          <div className="contact-band-copy">
            <span className="section-eyebrow">Contact</span>
            <h2>Open to Full-Time Opportunities</h2>
            <p>
              Exploring Applied AI Engineering, FinTech, Quantitative Research, and Software
              Engineering roles in the New York Metropolitan Area.
            </p>
          </div>
          <div className="contact-band-actions">
            <a href={`mailto:${profile.email}`} className="btn btn-primary">
              <FaEnvelope aria-hidden="true" /> Email Sam
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="btn btn-secondary"
            >
              {copied ? <FaCheck className="copied-icon" /> : <FaCopy />}
              {copied ? 'Email Copied' : profile.email}
            </button>
          </div>
        </Reveal>
      </div>
    </main>
  );
}

function App() {
  return (
    <div className="App">
      <ScrollManager />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="*" element={<HomePage />} />
      </Routes>

      <footer className="site-footer">
        <div className="page-shell footer-inner">
          <div className="footer-brand">
            <span className="footer-name">{profile.name}</span>
            <span className="footer-location">{profile.location}</span>
          </div>
          <div className="footer-links">
            <a href={`mailto:${profile.email}`} className="footer-link">
              <FaEnvelope aria-hidden="true" /> {profile.email}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              <FaLinkedin aria-hidden="true" /> LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              <FaGithub aria-hidden="true" /> GitHub
            </a>
            <a
              href={process.env.PUBLIC_URL + profile.resumeFile}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              <FaDownload aria-hidden="true" /> Resume
            </a>
          </div>
          <p className="footer-copy">&copy; {new Date().getFullYear()} {profile.name}</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
