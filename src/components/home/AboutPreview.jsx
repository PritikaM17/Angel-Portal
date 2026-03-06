import { Link } from 'react-router-dom';
import { LuArrowRight } from 'react-icons/lu';
import './AboutPreview.css';

const AboutPreview = () => (
  <section className="about-preview section">
    <div className="container about-preview-grid">
      <div className="about-preview-text">
        <span className="section-label">About Us</span>
        <h2 className="section-title">About Ascencia Malta</h2>
        <p className="about-preview-body">
          Ascencia Malta is located in Floriana – right on the doorstep of Valletta.
          Floriana was meant to be a suburb of Valletta, but it developed to be a town
          on its own. A short walk separates the two towns. Floriana sits in the very
          heart of the Maltese islands, with roads leading to all the bustling and major
          cities in Malta.
        </p>
        <Link to="/about" className="about-preview-link">
          Read More <LuArrowRight size={16} />
        </Link>
      </div>
      <div className="about-preview-image">
        <img
          src="https://images.unsplash.com/photo-1568700942090-19dc36fab0c4?w=800&q=80"
          alt="A charming street in Floriana, Malta"
          loading="lazy"
        />
      </div>
    </div>
  </section>
);

export default AboutPreview;
