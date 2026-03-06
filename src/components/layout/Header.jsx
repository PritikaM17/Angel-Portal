import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <header className="header">
      <div className="header-inner">
        {/* Logo */}
        <Link to="/" className="header-logo" aria-label="Ascencia Malta home">
          <svg
            className="header-logo-icon"
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M18 2L6 14h4v10h16V14h4L18 2z"
              fill="var(--color-primary)"
            />
            <rect x="13" y="18" width="10" height="6" rx="1" fill="var(--color-white)" />
            <circle cx="18" cy="10" r="3" fill="var(--color-white)" />
            <path
              d="M10 8c0-1 .5-2 1.5-2.5M26 8c0-1-.5-2-1.5-2.5"
              stroke="var(--color-primary)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <rect x="6" y="24" width="24" height="3" rx="1.5" fill="var(--color-primary-dark)" />
            <path
              d="M15 2.5h6M18 0v2.5"
              stroke="var(--color-primary)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          <span className="header-logo-text">
            <span className="header-logo-name">Ascencia</span>
            <span className="header-logo-sub">Malta</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="header-nav" aria-label="Main navigation">
          {NAV_LINKS.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`header-nav-link${pathname === to ? ' active' : ''}`}
            >
              {label}
            </Link>
          ))}
          <Link to="/contact" className="btn btn-primary header-cta">
            Contact Us
          </Link>
        </nav>

        {/* Hamburger */}
        <button
          className={`header-hamburger${menuOpen ? ' open' : ''}`}
          onClick={() => setMenuOpen(prev => !prev)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span className="header-hamburger-line" />
          <span className="header-hamburger-line" />
          <span className="header-hamburger-line" />
        </button>
      </div>

      {/* Mobile Overlay */}
      <div
        className={`header-mobile-backdrop${menuOpen ? ' open' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />
      <nav
        className={`header-mobile-overlay${menuOpen ? ' open' : ''}`}
        aria-label="Mobile navigation"
      >
        <div className="header-mobile-nav">
          {NAV_LINKS.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`header-mobile-link${pathname === to ? ' active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </Link>
          ))}
        </div>
        <div className="header-mobile-cta">
          <Link
            to="/contact"
            className="btn btn-primary"
            onClick={() => setMenuOpen(false)}
          >
            Contact Us
          </Link>
        </div>
      </nav>
    </header>
  );
}
