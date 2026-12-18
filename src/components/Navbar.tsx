import { useState } from 'react';
import { NAV_ITEMS, RESUME_URL } from '../data/content';
import { useScrolled, useActiveSection } from '../hooks/useScrollSpy';
import type { Theme } from '../types';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export default function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolled(50);
  const activeId = useActiveSection(NAV_ITEMS.map((item) => item.href.slice(1)));

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar">
      <div className="nav-container">
        <a href="#hero" className="nav-logo" onClick={closeMenu}>
          <span className="logo-bracket">{'{'}</span>DS<span className="logo-bracket">{'}'}</span>
        </a>

        <ul className={`nav-links${menuOpen ? ' open' : ''}`} id="navLinks">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={`nav-link${activeId === item.href.slice(1) ? ' active' : ''}`}
                onClick={closeMenu}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-right">
          <a href={RESUME_URL} download="Dushang Shah Resume.pdf" className="nav-resume-btn">Resume</a>
          <button
            id="themeToggle"
            className="theme-switch"
            role="switch"
            aria-checked={theme === 'light-mode'}
            aria-label="Toggle Theme"
            onClick={onToggleTheme}
          >
            <span className="theme-switch-track">
              <span className="theme-switch-thumb">
                <i className={`fas ${theme === 'light-mode' ? 'fa-moon' : 'fa-sun'}`} />
              </span>
            </span>
          </button>
        </div>

        <button
          className={`nav-toggle${menuOpen ? ' open' : ''}`}
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </nav>
  );
}
