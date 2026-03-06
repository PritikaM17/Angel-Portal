import './PageBanner.css';

export default function PageBanner({ title, subtitle }) {
  return (
    <section className="page-banner">
      <div className="page-banner-content">
        <h1 className="page-banner-title">{title}</h1>
        {subtitle && <p className="page-banner-subtitle">{subtitle}</p>}
      </div>
    </section>
  );
}
