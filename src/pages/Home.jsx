import { Link } from 'react-router-dom';
import { Download, FolderGit2, ArrowRight } from 'lucide-react';
import { developerProfile, skillsList, projectsList } from '../data/portfolioData';
import SectionHeader from '../components/common/SectionHeader';
import SkillRing from '../components/common/SkillRing';
import ProjectCard from '../components/common/ProjectCard';
import Reveal from '../components/common/Reveal';

export default function Home() {
  return (
    <>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-content">
            <p className="hero-eyebrow hero-stagger-1">
              <span className="accent-red">My</span> name is
            </p>
            <h1 className="hero-title hero-stagger-2">
              {developerProfile.name}
              <span className="typing-cursor" aria-hidden="true">|</span>
            </h1>
            <p className="hero-subtitle hero-stagger-3">
              I am a <span className="accent-red" style={{ fontWeight: 700 }}>Frontend &amp; Fullstack</span> developer
            </p>
            <p className="hero-summary hero-stagger-4">{developerProfile.shortBio}</p>

            <div className="hero-actions hero-stagger-5">
              <a href={developerProfile.resumeUrl} download className="btn btn-primary">
                <Download size={18} /> Download Resume
              </a>
              <Link to="/projects" className="btn btn-outline">
                <FolderGit2 size={18} /> Explore Projects
              </Link>
            </div>

            <div className="hero-stats hero-stagger-6">
              {developerProfile.highlights.map((item) => (
                <div key={item.label} className="stat-card">
                  <div className="stat-value">{item.value}</div>
                  <div className="stat-label">{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-visual hero-stagger-3">
            <div className="profile-blob float-gentle">
              <img src={developerProfile.profileImage} alt={developerProfile.name} />
            </div>
          </div>
        </div>
      </section>

      <section className="page-wrapper" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <SectionHeader
            prefix="Core"
            highlight="Skills"
            subtitle="Technologies I use to build responsive web and mobile products."
          />
          <div className="skills-grid">
            {skillsList.slice(0, 6).map((skill, idx) => (
              <SkillRing
                key={skill.name}
                name={skill.name}
                level={skill.level}
                category={skill.category}
                delay={idx * 70}
              />
            ))}
          </div>
          <Reveal delay={200} style={{ marginTop: '1.75rem' }}>
            <Link to="/skills" className="project-link">
              View full technical stack <ArrowRight size={16} className="arrow-shift" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="page-wrapper" style={{ paddingTop: '1rem' }}>
        <div className="container">
          <SectionHeader
            prefix="Featured"
            highlight="Projects"
            subtitle="Production-grade applications across React Native, MQTT real-time messaging, and Node.js."
          />
          <div className="projects-grid">
            {projectsList.slice(0, 3).map((project, idx) => (
              <ProjectCard key={project.slug} project={project} delay={idx * 100} />
            ))}
          </div>
          <Reveal delay={220} style={{ marginTop: '1.75rem' }}>
            <Link to="/projects" className="project-link">
              Browse all projects <ArrowRight size={16} className="arrow-shift" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
