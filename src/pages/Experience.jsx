import { experienceTimeline } from '../data/portfolioData';
import SectionHeader from '../components/common/SectionHeader';
import Reveal from '../components/common/Reveal';

export default function Experience() {
  return (
    <section className="page-wrapper">
      <div className="container">
        <SectionHeader
          prefix="Engineering"
          highlight="Experience"
          subtitle="Hands-on experience across frontend ecosystems, real-time messaging backends, and Linux production environments."
        />

        <div className="timeline">
          {experienceTimeline.map((item, idx) => (
            <Reveal key={item.role} delay={idx * 120}>
              <div className="timeline-item">
                <div className="timeline-meta">{item.period}</div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.2rem' }}>{item.role}</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '0.9rem', fontSize: '0.92rem' }}>
                  {item.organization}
                </p>
                <ul className="info-list">
                  {item.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
