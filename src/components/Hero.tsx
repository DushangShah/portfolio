import { useEffect, useRef } from 'react';
import {
  HERO_STATS,
  HERO_ROLES,
  HERO_LOCATION,
  HERO_INITIALS,
  RESUME_URL,
  SOCIAL_ICON_LINKS,
} from '../data/content';
import { useCountUp } from '../hooks/useCountUp';
import { useTypewriter } from '../hooks/useTypewriter';

function scrollToNextSection() {
  const nextSection = document.getElementById('about');
  if (!nextSection) return;
  const navHeight = document.getElementById('navbar')?.offsetHeight ?? 72;
  const targetPos = nextSection.getBoundingClientRect().top + window.scrollY - navHeight - 20;
  window.scrollTo({ top: targetPos, behavior: 'smooth' });
}

function StatItem({ target, suffix, label }: { target: number; suffix: string; label: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const value = useCountUp(target, ref);

  return (
    <div className="stat-item">
      <span className="stat-number" ref={ref}>{value}</span>
      <span className="stat-plus">{suffix}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

export default function Hero() {
  const gridRef = useRef<HTMLDivElement>(null);
  const typedRole = useTypewriter(HERO_ROLES);

  // Parallax on the hero background grid (desktop only)
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || !window.matchMedia('(min-width: 769px)').matches) return;

    const handleScroll = () => {
      grid.style.transform = `translateY(${window.scrollY * 0.3}px)`;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="hero hero-split" id="hero">
      <div className="hero-bg-grid" ref={gridRef} />

      <div className="hero-split-layout">
        {/* ---------- Left column: text ---------- */}
        <div className="hero-content">
          <div className="hero-badge" data-animate>
            <span aria-hidden="true">👋</span> Welcome to my portfolio
          </div>

          <p className="hero-greeting">Hello, I'm</p>
          <h1 className="hero-name-line">Dushang Shah</h1>

          <div className="hero-role-line">
            <span className="hero-role-text">{typedRole}</span>
            <span className="hero-role-cursor" aria-hidden="true" />
          </div>

          <p className="hero-subtitle">
            I transform raw data into powerful insights. Currently pursuing my{' '}
            <strong>MS in Informatics at Northeastern University</strong>, with 3+ years of
            building scalable ETL pipelines, crafting dashboards, and engineering
            data solutions that drive real business impact.
          </p>

          <div className="hero-location-pill">
            <i className="fas fa-location-dot" aria-hidden="true" /> {HERO_LOCATION}
          </div>

          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">
              <span>Let's Talk</span>
            </a>
            <a href={RESUME_URL} download="Dushang Shah Resume.pdf" className="btn btn-outline">
              <span>Download Resume</span>
            </a>
          </div>

          <div className="hero-social-row">
            {SOCIAL_ICON_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={link.label}
                className="hero-social-icon"
              >
                <i className={link.icon} />
              </a>
            ))}
          </div>

          <div className="hero-stats">
            {HERO_STATS.map((stat, i) => (
              <div key={stat.label} style={{ display: 'contents' }}>
                <StatItem {...stat} />
                {i < HERO_STATS.length - 1 && <div className="stat-divider" />}
              </div>
            ))}
          </div>
        </div>

        {/* ---------- Right column: avatar graphic ---------- */}
        <div className="hero-visual">
          <div className="hero-visual-ring" aria-hidden="true" />
          <div className="hero-visual-circle" aria-hidden="true">
            <span>{HERO_INITIALS}</span>
          </div>
          <div className="hero-floating-shape shape-square" aria-hidden="true" />
          <div className="hero-floating-shape shape-circle" aria-hidden="true" />

          <button
            className="hero-scroll-indicator"
            onClick={scrollToNextSection}
            aria-label="Scroll to explore"
          >
            <span>Scroll to explore</span>
            <div className="scroll-mouse">
              <div className="scroll-mouse-wheel" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
