import { useEffect, useRef, useState } from 'react';

export default function SkillRing({ name, level, category, delay = 0 }) {
  const [progress, setProgress] = useState(0);
  const [inView, setInView] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const node = cardRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    let current = 0;
    const step = Math.max(1, Math.ceil(level / 38));
    const timeout = setTimeout(() => {
      const timer = setInterval(() => {
        current += step;
        if (current >= level) {
          setProgress(level);
          clearInterval(timer);
        } else {
          setProgress(current);
        }
      }, 20);
      return () => clearInterval(timer);
    }, delay);

    return () => clearTimeout(timeout);
  }, [inView, level, delay]);

  const degree = progress * 3.6;

  return (
    <div
      ref={cardRef}
      className={`skill-card reveal reveal-up ${inView ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div
        className="skill-ring"
        style={{
          backgroundImage: `conic-gradient(var(--accent-red) ${degree}deg, rgba(255,255,255,0.12) 0deg)`,
        }}
      >
        <div className="skill-ring-inner">{progress}%</div>
      </div>
      <h3 className="skill-name">{name}</h3>
      {category && <span className="skill-category-tag">{category}</span>}
    </div>
  );
}
