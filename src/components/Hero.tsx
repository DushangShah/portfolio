import { useRef } from 'react';
import {
  HERO_LOCATION,
  RESUME_URL,
  SOCIAL_ICON_LINKS,
} from '../data/content';

function scrollToNextSection() {
  const nextSection = document.getElementById('about');
  if (!nextSection) return;
  const navHeight = document.getElementById('navbar')?.offsetHeight ?? 72;
  const targetPos = nextSection.getBoundingClientRect().top + window.scrollY - navHeight - 20;
  window.scrollTo({ top: targetPos, behavior: 'smooth' });
}

export default function Hero() {
  const gridRef = useRef<HTMLDivElement>(null);

  return (
    <section className="hero-editorial" id="hero">
      <div className="editorial-watermark" aria-hidden="true">DS</div>

      <div className="editorial-social-rail">
        {SOCIAL_ICON_LINKS.map((link) => (
          <a
            key={link.id}
            href={link.href}
            target={link.href.startsWith('http') ? '_blank' : undefined}
            rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            aria-label={link.label}
          >
            <i className={link.icon} />
          </a>
        ))}
      </div>

      <div className="editorial-content">
        <div className="editorial-eyebrow">
          <span className="editorial-dot" /> DATA &bull; ENGINEERING &bull; ANALYTICS
        </div>

        <h1 className="editorial-headline">
          Data Engineer<br />
          <span className="editorial-script">who builds pipelines people trust.</span>
        </h1>

        <p className="editorial-subtitle">
          I'm Dushang Shah. I transform raw data into powerful insights — currently
          pursuing my MS in Informatics at Northeastern University, with 3+ years of
          building scalable ETL pipelines and engineering data solutions that drive
          real business impact.
        </p>

        <div className="editorial-actions">
          <a href="#projects" className="editorial-btn editorial-btn-filled">
            Explore my work →
          </a>
          <a href="#contact" className="editorial-btn editorial-btn-outline">
            Let's connect
          </a>
        </div>

        <div className="editorial-location">
          <i className="fas fa-location-dot" /> {HERO_LOCATION}
        </div>
      </div>

      <button className="editorial-scroll" onClick={scrollToNextSection} aria-label="Scroll to explore">
        <span>Scroll</span>
        <div className="scroll-mouse">
          <div className="scroll-mouse-wheel" />
        </div>
      </button>

      
      <div ref={gridRef} style={{ display: 'none' }} />
    </section>
  );
}