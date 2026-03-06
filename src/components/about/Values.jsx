import { LuGlobe, LuGraduationCap, LuBriefcase } from 'react-icons/lu';
import './Values.css';

const VALUES = [
  {
    Icon: LuGlobe,
    title: 'Openness to International Markets',
    accent: '#0f3460',
    description:
      'Our programs have been specifically designed to host international students and enable French students to do their internship in the English language or part of their training in another country, at the heart of the international system.',
  },
  {
    Icon: LuGraduationCap,
    title: 'Teaching Excellence',
    accent: '#c8102e',
    description:
      'The member schools of Ascencia are all recognised in their specialised domains and prepare graduates to achieve insertion in world job markets. The faculty comprises an academic lecturing body and the best professional players.',
  },
  {
    Icon: LuBriefcase,
    title: 'Job Access',
    accent: '#53354a',
    description:
      'Because each training course corresponds to a personal ambition, all our students receive individual attention. The success of each student is our priority. Professional integration, promoted by work-linked training, is our top priority.',
  },
];

export default function Values() {
  return (
    <section className="values section">
      <div className="container">
        <p className="section-label">Our Values</p>
        <h2 className="section-title">Excellence, A Priority for Ascencia</h2>
        <div className="values-grid">
          {VALUES.map((v) => (
            <article
              className="value-card"
              key={v.title}
              style={{ '--val-accent': v.accent }}
            >
              <div className="value-icon-wrap">
                <v.Icon className="value-icon" />
              </div>
              <h3 className="value-title">{v.title}</h3>
              <p className="value-desc">{v.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
