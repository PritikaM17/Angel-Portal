import { LuMapPin, LuMail, LuSend, LuPhone } from 'react-icons/lu';
import { FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import './ContactInfo.css';

const INFO_ITEMS = [
  {
    Icon: LuMapPin,
    label: 'Address',
    value: '23, Vincenzo Dimech Street, Floriana, Malta',
  },
  {
    Icon: LuMail,
    label: 'Email',
    value: 'info@ascenciamalta.mt',
    href: 'mailto:info@ascenciamalta.mt',
  },
  {
    Icon: LuSend,
    label: 'Erasmus',
    value: 'erasmus@ascenciamalta.mt',
    href: 'mailto:erasmus@ascenciamalta.mt',
  },
  {
    Icon: LuPhone,
    label: 'Phone',
    value: '+356 xxxx xxxx',
  },
];

const SOCIALS = [
  { name: 'Facebook', href: '#', Icon: FaFacebookF },
  { name: 'Instagram', href: '#', Icon: FaInstagram },
  { name: 'LinkedIn', href: '#', Icon: FaLinkedinIn },
];

export default function ContactInfo() {
  return (
    <aside className="contact-info">
      <h3 className="contact-info-title">Get in Touch</h3>

      <ul className="contact-info-list">
        {INFO_ITEMS.map((item) => (
          <li className="contact-info-item" key={item.label}>
            <span className="contact-info-icon">
              <item.Icon />
            </span>
            <div>
              <p className="contact-info-label">{item.label}</p>
              {item.href ? (
                <a href={item.href} className="contact-info-value contact-info-link">
                  {item.value}
                </a>
              ) : (
                <p className="contact-info-value">{item.value}</p>
              )}
            </div>
          </li>
        ))}
      </ul>

      <div className="contact-map-placeholder">
        <LuMapPin size={32} opacity={0.4} />
        <span>Map</span>
      </div>

      <div className="contact-socials">
        {SOCIALS.map((s) => (
          <a
            key={s.name}
            href={s.href}
            className="contact-social-link"
            aria-label={s.name}
            target="_blank"
            rel="noopener noreferrer"
          >
            <s.Icon />
          </a>
        ))}
      </div>
    </aside>
  );
}
