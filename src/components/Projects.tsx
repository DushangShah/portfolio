import { useRef, type MouseEvent, type ReactNode } from 'react';
import { PROJECTS } from '../data/content';
import type { ProjectItem } from '../types';

/** Renders "**bold**" markup in a description as <strong>, everything else as plain text. */
function renderDescription(description: string): ReactNode[] {
  const parts = description.split(/\*\*(.+?)\*\*/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? <strong key={i}>{part}</strong> : <span key={i}>{part}</span>
  );
}

function ProjectCard({ project }: { project: ProjectItem }) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Desktop-only 3D tilt on mouse move, matches the original script.js behavior
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!window.matchMedia('(min-width: 769px)').matches) return;
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -3;
    const rotateY = ((x - centerX) / centerX) * 3;

    card.style.transform = `translateY(-4px) perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = 'translateY(0) perspective(800px) rotateX(0deg) rotateY(0deg)';
  };

  return (
    <div
      className={`project-card${project.featured ? ' featured' : ''}`}
      data-animate
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="project-number">{project.number}</div>
      <div className="project-content">
        <div className="project-category">{project.category}</div>
        <h3>{project.title}</h3>
        <p>{renderDescription(project.description)}</p>
        <div className="project-tech">
          {project.tech.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
        <div className="project-links">
          <a href={project.codeUrl} target="_blank" rel="noopener noreferrer">
            <i className="fab fa-github" /> Code
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section className="section projects" id="projects">
      <div className="container">
        <div className="section-label">
          <span className="label-number">03</span>
          <span className="label-line" />
          <span className="label-text">Projects</span>
        </div>
        <h2 className="section-heading">Featured Projects</h2>

        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <ProjectCard project={project} key={project.id} />
          ))}
        </div>

        <div className="projects-cta">
          <a href="https://github.com/dushang-shah" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            <i className="fab fa-github" />
            <span>See All Projects on GitHub</span>
          </a>
        </div>
      </div>
    </section>
  );
}
