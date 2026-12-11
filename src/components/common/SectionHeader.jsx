import Reveal from './Reveal';

export default function SectionHeader({ prefix, highlight, subtitle }) {
  return (
    <Reveal className="section-header">
      <h1 className="section-title">
        {prefix} <span className="accent-red">{highlight}</span>
      </h1>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </Reveal>
  );
}
