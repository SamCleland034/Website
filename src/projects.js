import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import './App.css';
import {
  IconGitHub as FaGithub,
  IconExternal as FaExternalLinkAlt,
  IconArrowLeft as FaArrowLeft,
} from './components/Icons.js';
import { Reveal } from './Reveal.js';
import { projects, PROJECT_CATEGORIES } from './data/portfolioData.js';

function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categoryCounts = useMemo(() => {
    const counts = { All: projects.length };
    PROJECT_CATEGORIES.slice(1).forEach(cat => {
      counts[cat] = projects.filter(p => p.categories.includes(cat)).length;
    });
    return counts;
  }, []);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter(p => p.categories.includes(activeCategory));
  }, [activeCategory]);

  return (
    <main className="projects-page">
      <div className="page-shell">
        <div className="projects-header">
          <Link to="/" className="back-link">
            <FaArrowLeft aria-hidden="true" /> Back to Overview
          </Link>
          <span className="section-eyebrow">Archive · {projects.length} Projects</span>
          <h1>Projects &amp; Technical Work</h1>
          <p className="projects-intro">
            Selected systems spanning LLM-driven alpha research, production RAG applications,
            machine learning models, and enterprise full-stack software.
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
          {PROJECT_CATEGORIES.map(category => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`filter-chip ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              <span>{category}</span>
              <span className="filter-count">{categoryCounts[category]}</span>
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="no-results">No projects match that category.</p>
        ) : (
          <div className="project-list">
            {filtered.map((project, index) => (
              <Reveal key={project.id} delay={(index % 3) * 60} className="project-card">
                <div className="project-card-top">
                  <span className="project-category">{project.category}</span>
                  <span className="project-outcome">{project.outcome}</span>
                </div>
                <h2>{project.title}</h2>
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
                  {!project.link && !project.demoLink && (
                    <span className="project-private-note">Delivered for UNMAS / OICT</span>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default Projects;
