import { LuGraduationCap, LuChartColumnIncreasing, LuBookOpen, LuAward, LuTarget, LuFileText, LuTrophy } from 'react-icons/lu';
import './ProgramsSection.css';

const programs = [
  { id: 1, name: 'Postgraduate Programmes', Icon: LuGraduationCap, accent: '#c8102e' },
  { id: 2, name: 'MBA Degrees', Icon: LuChartColumnIncreasing, accent: '#0f3460' },
  { id: 3, name: 'DBA Degrees', Icon: LuBookOpen, accent: '#53354a' },
  { id: 4, name: 'Masters Degrees', Icon: LuAward, accent: '#16213e' },
  { id: 5, name: 'Bachelor Degrees', Icon: LuTarget, accent: '#c8102e' },
  { id: 6, name: 'Diploma Programmes', Icon: LuFileText, accent: '#0f3460' },
  { id: 7, name: 'Award Certificates', Icon: LuTrophy, accent: '#53354a' },
];

const ProgramsSection = () => (
  <section className="programs section" id="programs">
    <div className="container">
      <div className="programs-header">
        <span className="section-label">Courses</span>
        <h2 className="section-title">Find the Best Programme for Yourself</h2>
        <p className="section-subtitle">
          Because each training course corresponds to a personal ambition, all our
          students receive individual attention. The success of each student is our priority.
        </p>
      </div>
      <div className="programs-grid">
        {programs.map((p) => (
          <article
            className="program-card"
            key={p.id}
            style={{ '--card-accent': p.accent }}
          >
            <div className="program-card-icon-wrap">
              <p.Icon className="program-card-icon" />
            </div>
            <h3 className="program-card-name">{p.name}</h3>
            <span className="program-card-arrow" aria-hidden="true">→</span>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default ProgramsSection;
