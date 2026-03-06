import './Partners.css';

const partnerSlots = Array.from({ length: 6 }, (_, i) => i + 1);

const Partners = ({ title = 'We Are Proudly Partnered With' }) => (
  <section className="partners section">
    <div className="container">
      <div className="partners-header">
        <span className="section-label">Partner Institutions</span>
        <h2 className="section-title">{title}</h2>
        <p className="section-subtitle">
          Ascencia Malta is accredited by leading institutions
        </p>
      </div>
      <div className="partners-grid">
        {partnerSlots.map((n) => (
          <div className="partner-logo-box" key={n}>
            <span className="partner-logo-text">Partner Logo</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Partners;
