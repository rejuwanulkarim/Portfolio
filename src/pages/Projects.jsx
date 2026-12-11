import { useState } from 'react';
import { projectsList } from '../data/portfolioData';
import SectionHeader from '../components/common/SectionHeader';
import ProjectCard from '../components/common/ProjectCard';

const projectCategories = ['All', 'Mobile & Web', 'Real-Time Systems', 'Backend & Cloud'];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const visibleProjects =
    activeFilter === 'All'
      ? projectsList
      : projectsList.filter((item) => item.category === activeFilter);

  return (
    <section className="page-wrapper">
      <div className="container">
        <SectionHeader
          prefix="Featured"
          highlight="Projects"
          subtitle="Case studies covering student/staff platforms, MQTT real-time messaging, and push notification pipelines."
        />

        <div className="skills-filter">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-chip ${activeFilter === cat ? 'active' : ''}`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="projects-grid" key={activeFilter}>
          {visibleProjects.map((project, idx) => (
            <ProjectCard key={project.slug} project={project} delay={idx * 85} />
          ))}
        </div>
      </div>
    </section>
  );
}
