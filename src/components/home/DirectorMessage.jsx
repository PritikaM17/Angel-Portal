import './DirectorMessage.css';

const DirectorMessage = () => (
  <section className="director section">
    <div className="container director-grid">
      <div className="director-text">
        <span className="section-label">Welcome</span>
        <h2 className="section-title">Welcome to Ascencia Business School!</h2>
        <blockquote className="director-quote">
          &ldquo;As the Director of Ascencia Malta Business and English Language School,
          it is an honour and a pleasure to welcome you dear students and faculty to our
          beautiful campus in Floriana, Malta. I am honoured to spearhead a school that
          is built on a solid foundation of academic integrity and excellence paired with
          an inherent commitment to learn, teach, innovate and champion knowledge and
          business success.&rdquo;
        </blockquote>
        <div className="director-author">
          <strong className="director-author-name">Dr. Tess Giordmaina</strong>
          <span className="director-author-role">Director of Ascencia Malta</span>
        </div>
      </div>
      <div className="director-photo">
        <img
          src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80"
          alt="Dr. Tess Giordmaina, Director of Ascencia Malta"
          loading="lazy"
        />
      </div>
    </div>
  </section>
);

export default DirectorMessage;
