import { LuUser } from 'react-icons/lu';
import './Tutors.css';

const TUTORS = [
  { name: 'Faculty Member', role: 'Industry Expert' },
  { name: 'Faculty Member', role: 'Industry Expert' },
  { name: 'Faculty Member', role: 'Industry Expert' },
];

export default function Tutors() {
  return (
    <section className="tutors section">
      <div className="container">
        <p className="section-label">Our Tutors</p>
        <h2 className="section-title">
          Some Special Teachers from the Industry!
        </h2>
        <p className="tutors-desc">
          At Ascencia Malta, you'll experience a friendly and welcoming
          student-centred learning environment. Our lecturers, many
          entrepreneurs themselves, provide learners with the opportunity to
          build their professional and academic qualifications through a career
          path that meets their interests and aspirations in their chosen career.
          Ascencia Malta lecturers support, mentor and guide you through the
          skills, knowledge and practical work experience to achieve your goals.
        </p>
        <div className="tutors-grid">
          {TUTORS.map((tutor, i) => (
            <div className="tutor-card" key={i}>
              <div className="tutor-avatar">
                <LuUser className="tutor-avatar-icon" />
              </div>
              <h3 className="tutor-name">{tutor.name}</h3>
              <p className="tutor-role">{tutor.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
