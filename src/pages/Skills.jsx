import { useState } from 'react';
import { skillsList } from '../data/portfolioData';
import SectionHeader from '../components/common/SectionHeader';
import SkillRing from '../components/common/SkillRing';

const categories = ['All', 'Frontend', 'Mobile', 'State & API', 'Backend & Ops'];

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredSkills =
    selectedCategory === 'All'
      ? skillsList
      : skillsList.filter((skill) => skill.category === selectedCategory);

  return (
    <section className="page-wrapper">
      <div className="container">
        <SectionHeader
          prefix="Technical"
          highlight="Skills"
          subtitle="Filter by stack layer to inspect frontend, mobile, API integration, and deployment capabilities."
        />

        <div className="skills-filter" role="tablist" aria-label="Skill categories">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-chip ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="skills-grid" key={selectedCategory}>
          {filteredSkills.map((skill, idx) => (
            <SkillRing
              key={skill.name}
              name={skill.name}
              level={skill.level}
              category={skill.category}
              delay={idx * 55}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
