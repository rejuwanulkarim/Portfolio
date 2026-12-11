import { Link } from 'react-router-dom';
import { Download, Mail } from 'lucide-react';
import { developerProfile } from '../data/portfolioData';
import SectionHeader from '../components/common/SectionHeader';
import Reveal from '../components/common/Reveal';

export default function About() {
  return (
    <section className="page-wrapper">
      <div className="container">
        <SectionHeader
          prefix="About"
          highlight="Myself"
          subtitle={`${developerProfile.role} based in ${developerProfile.location}.`}
        />

        <div className="two-col-grid" style={{ marginBottom: '2rem' }}>
          <Reveal delay={60}>
            <div className="info-card">
              <h3>Who I Am</h3>
              {developerProfile.longBio.map((paragraph, idx) => (
                <p key={idx} style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                  {paragraph}
                </p>
              ))}
              <div className="hero-actions" style={{ marginTop: '1.25rem', marginBottom: 0 }}>
                <a href={developerProfile.resumeUrl} download className="btn btn-primary">
                  <Download size={17} /> Resume PDF
                </a>
                <Link to="/contact" className="btn btn-outline">
                  <Mail size={17} /> Get In Touch
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="info-card">
              <h3>What I Bring to a Team</h3>
              <ul className="info-list">
                <li>Component-based architecture in React.js (Vite) and React Native CLI.</li>
                <li>Clean server-state caching and optimistic updates with TanStack Query &amp; Zustand.</li>
                <li>Real-time messaging and push notification pipelines using MQTT and Firebase FCM.</li>
                <li>End-to-end backend &amp; VPS deployment familiarity with Node.js, Express, MySQL, Redis, Nginx, and PM2.</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
