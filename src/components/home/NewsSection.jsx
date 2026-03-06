import { Link } from 'react-router-dom';
import { LuNewspaper, LuArrowRight } from 'react-icons/lu';
import './NewsSection.css';

const articles = [
  {
    id: 1,
    date: '02/02/2026',
    title: 'World Cancer Day – Cancer Awareness at Ascencia Malta',
    excerpt:
      'Ascencia Malta February 2026, About Puttinu Cares: Puttinu Cares is a\u2026',
  },
  {
    id: 2,
    date: '02/02/2026',
    title: 'A New National Benchmark and Historic Achievement',
    excerpt:
      'Ascencia Malta February 2026, A new national benchmark has been\u2026',
  },
  {
    id: 3,
    date: '20/09/2025',
    title: 'Ascencia Malta to Present at ICEF Rio de Janeiro',
    excerpt:
      'Ascencia Malta September 2025, Ascencia Malta is pleased to announce\u2026',
  },
];

const NewsSection = () => (
  <section className="news section">
    <div className="container">
      <div className="news-header">
        <span className="section-label">News</span>
        <h2 className="section-title">Discover Our News &amp; Events</h2>
      </div>
      <div className="news-grid">
        {articles.map((a) => (
          <article className="news-card" key={a.id}>
            <div className="news-card-image">
              <LuNewspaper className="news-card-bg-icon" />
              <span className="news-card-date">{a.date}</span>
            </div>
            <div className="news-card-body">
              <h3 className="news-card-title">{a.title}</h3>
              <p className="news-card-excerpt">{a.excerpt}</p>
              <Link to="/" className="news-card-link">
                Read More <LuArrowRight size={14} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default NewsSection;
