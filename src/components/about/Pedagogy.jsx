import './Pedagogy.css';

export default function Pedagogy() {
  return (
    <section className="pedagogy section">
      <div className="container pedagogy-grid">
        <div className="pedagogy-text">
          <p className="section-label">About</p>
          <h2 className="section-title">
            A Participative and Innovative Pedagogy
          </h2>
          <p className="pedagogy-body">
            Our training courses are based on a participative and innovative
            pedagogy based on the value of the example and the constant exchange
            between learners and experienced professionals. The realities of
            corporate life are at the heart of the personalized learning methods
            we use. They are intended to identify potentials and to hatch
            vocations of managers and business developers. Our campus is also
            open to all international candidates who wish to study management in
            Malta.
          </p>
        </div>
        <div className="pedagogy-image">
          <img
            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&q=80"
            alt="Students studying together"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
