import { Link } from 'react-router-dom';
import { LuArrowRight } from 'react-icons/lu';
import './CTABanner.css';

const CTABanner = () => (
  <section className="cta-banner">
    <div className="container cta-banner-inner">
      <h2 className="cta-banner-heading">Join Us!</h2>
      <p className="cta-banner-text">
        You wish to join the Ascencia Business School community? The registration and
        admission procedure is simple and totally free. Our team can get back to you for any questions!
      </p>
      <Link to="/contact" className="btn btn-white cta-banner-btn">
        Get in Touch <LuArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
      </Link>
    </div>
  </section>
);

export default CTABanner;
