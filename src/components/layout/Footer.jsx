import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTiktok, FaYoutube } from 'react-icons/fa';
import './Footer.css';

const COURSES = [
  { label: 'DBA', to: '/' },
  { label: 'MBA in Leadership Excellence', to: '/' },
  { label: 'Master of Science', to: '/' },
  { label: 'Master of Arts', to: '/' },
  { label: 'Post Graduate Diploma', to: '/' },
  { label: 'Bachelor', to: '/' },
  { label: 'Undergraduate Diploma', to: '/' },
  { label: 'Award Certificates', to: '/' },
];

const QUICK_LINKS = [
  { label: 'About Us', to: '/about' },
  { label: 'Our Team', to: '/' },
  { label: 'Work with Us', to: '/' },
  { label: 'English School', to: '/' },
  { label: 'Visa Requirements', to: '/' },
  { label: 'Study in Malta', to: '/' },
];

const SOCIALS = [
  { name: 'Facebook', Icon: FaFacebookF, url: 'https://facebook.com' },
  { name: 'Instagram', Icon: FaInstagram, url: 'https://instagram.com' },
  { name: 'LinkedIn', Icon: FaLinkedinIn, url: 'https://linkedin.com' },
  { name: 'TikTok', Icon: FaTiktok, url: 'https://tiktok.com' },
  { name: 'YouTube', Icon: FaYoutube, url: 'https://youtube.com' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-col">
          <Link to="/" className="footer-brand-logo" aria-label="Ascencia Malta home">
            <svg
              className="footer-brand-icon"
              viewBox="0 0 36 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path d="M18 2L6 14h4v10h16V14h4L18 2z" fill="var(--color-primary)" />
              <rect x="13" y="18" width="10" height="6" rx="1" fill="var(--color-white)" />
              <circle cx="18" cy="10" r="3" fill="var(--color-white)" />
              <rect x="6" y="24" width="24" height="3" rx="1.5" fill="var(--color-primary-dark)" />
              <path d="M15 2.5h6M18 0v2.5" stroke="var(--color-primary)" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span className="footer-brand-text">
              <span className="footer-brand-name">Ascencia</span>
              <span className="footer-brand-sub">Malta</span>
            </span>
          </Link>
          <p className="footer-address">
            23, Vincenzo Dimech Street,<br />
            Floriana, Malta
          </p>
          <a href="mailto:erasmus@ascenciamalta.mt" className="footer-email">
            erasmus@ascenciamalta.mt
          </a>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Courses</h4>
          <div className="footer-links">
            {COURSES.map(({ label, to }) => (
              <Link key={label} to={to} className="footer-link">{label}</Link>
            ))}
          </div>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Quick Links</h4>
          <div className="footer-links">
            {QUICK_LINKS.map(({ label, to }) => (
              <Link key={label} to={to} className="footer-link">{label}</Link>
            ))}
          </div>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Follow Us</h4>
          <div className="footer-socials">
            {SOCIALS.map(({ name, Icon, url }) => (
              <a
                key={name}
                href={url}
                className="footer-social-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          &copy; 2025 Ascencia Malta &nbsp;|&nbsp; Licensed by MFHEA &nbsp;|&nbsp; Member of Coll&egrave;ge de Paris
        </div>
      </div>
    </footer>
  );
}
