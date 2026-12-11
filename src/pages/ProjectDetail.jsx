import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { projectsList } from '../data/portfolioData';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projectsList.find((item) => item.slug === slug);

  if (!project) {
    return (
      <section className="page-wrapper">
        <div className="container">
          <h2>Project Not Found</h2>
          <p style={{ color: 'var(--text-secondary)', margin: '0.75rem 0 1.5rem' }}>
            The requested project route does not exist.
          </p>
          <Link to="/projects" className="btn btn-primary">
            <ArrowLeft size={16} /> Back to Projects
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="page-wrapper">
      <div className="container">
        <Link to="/projects" className="project-link" style={{ marginBottom: '1.5rem' }}>
          <ArrowLeft size={16} /> All Projects
        </Link>

        <div className="info-card">
          <span className="project-badge">{project.category}</span>
          <h1 className="section-title" style={{ marginBottom: '0.75rem' }}>
            {project.title}
          </h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '70ch', marginBottom: '1.5rem' }}>
            {project.description}
          </p>

          <h3>Key Implementation Highlights</h3>
          <ul className="info-list" style={{ marginBottom: '1.75rem' }}>
            {project.highlights.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>

          <h3>Technology Stack</h3>
          <div className="tech-tags">
            {project.tech.map((t) => (
              <span key={t} className="tech-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <CheckCircle2 size={13} color="var(--accent-amber)" /> {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
