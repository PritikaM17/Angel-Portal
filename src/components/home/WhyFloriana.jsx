import { LuLandmark, LuBuilding2, LuTreePine, LuMusic, LuSparkles } from 'react-icons/lu';
import './WhyFloriana.css';

const features = [
  { id: 1, Icon: LuLandmark, title: 'Because of History', color: '#c8102e' },
  { id: 2, Icon: LuBuilding2, title: 'Architecture', color: '#0f3460' },
  { id: 3, Icon: LuTreePine, title: 'Public Gardens', color: '#1a7a4c' },
  { id: 4, Icon: LuMusic, title: 'Music Festivals', color: '#53354a' },
  { id: 5, Icon: LuSparkles, title: 'Its Authenticity', color: '#b8860b' },
];

const WhyFloriana = () => (
  <section className="why-floriana section">
    <div className="container">
      <div className="why-floriana-header">
        <span className="section-label">Study in Malta</span>
        <h2 className="section-title">Why Floriana?</h2>
        <p className="section-subtitle" style={{ margin: '0 auto' }}>
          And because there is a lot more... But you have to discover!
        </p>
      </div>
      <div className="why-floriana-cards">
        {features.map((f) => (
          <article
            className="floriana-card"
            key={f.id}
            style={{ '--card-color': f.color }}
          >
            <div className="floriana-card-icon-ring">
              <f.Icon className="floriana-card-icon" />
            </div>
            <h3 className="floriana-card-title">{f.title}</h3>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default WhyFloriana;
