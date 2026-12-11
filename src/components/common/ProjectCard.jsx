import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal';

export default function ProjectCard({ project, delay = 0 }) {
  return (
    <Reveal delay={delay}>
      <article className="project-card">
        <div>
          <span className="project-badge">{project.category}</span>
          <h3 className="project-title">{project.title}</h3>
          <p className="project-desc">{project.summary}</p>
          <div className="tech-tags">
            {project.tech.map((item) => (
              <span key={item} className="tech-tag">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="project-footer">
          <Link to={`/projects/${project.slug}`} className="project-link">
            View Architecture <ArrowRight size={16} className="arrow-shift" />
          </Link>
        </div>
      </article>
    </Reveal>
  );
}
