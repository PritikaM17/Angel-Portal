import { useState } from 'react';
import './Campuses.css';

const campuses = [
  {
    id: 'paris',
    name: 'Paris',
    description:
      'Ascencia Business School and its international programs are pleased to welcome you on its Paris campus.',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80',
    gradient: 'linear-gradient(135deg, #1a1a2e 0%, #0f3460 100%)',
  },
  {
    id: 'valencia',
    name: 'Valencia',
    description:
      'Ascencia Business School and its international programs are pleased to welcome you on its Valencia campus.',
    image: 'https://images.unsplash.com/photo-1599832571676-996fa5f46e7e?w=600&q=80',
    gradient: 'linear-gradient(135deg, #53354a 0%, #c8102e 100%)',
  },
];

const CampusCard = ({ campus }) => {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <article className="campus-card">
      <div
        className="campus-card-fallback"
        style={{ background: campus.gradient }}
      />
      <img
        src={campus.image}
        alt={`${campus.name} campus`}
        className={`campus-card-bg${imgLoaded ? ' loaded' : ''}`}
        onLoad={() => setImgLoaded(true)}
        loading="lazy"
      />
      <div className="campus-card-overlay" />
      <div className="campus-card-content">
        <h3 className="campus-card-name">{campus.name}</h3>
        <p className="campus-card-desc">{campus.description}</p>
      </div>
    </article>
  );
};

const Campuses = () => (
  <section className="campuses section">
    <div className="container">
      <div className="campuses-header">
        <span className="section-label">Our Campuses</span>
        <h2 className="section-title">Discover Ascencia Worldwide</h2>
      </div>
      <div className="campuses-grid">
        {campuses.map((c) => (
          <CampusCard campus={c} key={c.id} />
        ))}
      </div>
    </div>
  </section>
);

export default Campuses;
