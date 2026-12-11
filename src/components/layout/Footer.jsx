import { Link } from 'react-router-dom';
import { developerProfile, navItems } from '../../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <strong className="accent-gold">{developerProfile.name}</strong>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            &copy; {currentYear} All rights reserved. Built with React &amp; Vite.
          </p>
        </div>

        <div className="footer-links">
          {navItems.map((item) => (
            <Link key={item.path} to={item.path}>
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
