import { useState } from 'react';
import './HeroSection.css';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1920&q=80';

const scrollToPrograms = (e) => {
  e.preventDefault();
  const el = document.getElementById('programs');
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

const HeroSection = () => {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <section className="hero">
      <div className="hero-bg-gradient" />
      <img
        src={HERO_IMAGE}
        alt=""
        className={`hero-bg-img${imgLoaded ? ' loaded' : ''}`}
        onLoad={() => setImgLoaded(true)}
        aria-hidden="true"
      />
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="hero-tagline">We are eager to give you the best education</p>
        <h1 className="hero-heading">Welcome to<br />Ascencia Malta</h1>
        <a href="#programs" onClick={scrollToPrograms} className="btn btn-white hero-cta">
          Discover Our Courses
        </a>
      </div>
      <button
        className="hero-scroll-indicator"
        onClick={scrollToPrograms}
        aria-label="Scroll to courses"
      >
        <span className="hero-chevron" />
      </button>
    </section>
  );
};

export default HeroSection;
