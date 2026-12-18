import { EDUCATION } from '../data/content';

export default function Education() {
  return (
    <section className="section education" id="education">
      <div className="container">
        <div className="section-label">
          <span className="label-number">05</span>
          <span className="label-line" />
          <span className="label-text">Education</span>
        </div>
        <h2 className="section-heading">Education</h2>
        <div className="education-grid">
          {EDUCATION.map((edu) => (
            <div className="edu-card" data-animate key={edu.id}>
              <div className="edu-icon"><i className="fas fa-graduation-cap" /></div>
              <div className="edu-content">
                <h3>{edu.degree}</h3>
                <h4>{edu.school}</h4>
                <p className="edu-meta">
                  <span><i className="fas fa-map-marker-alt" /> {edu.location}</span>
                  <span><i className="fas fa-calendar-alt" /> {edu.dateRange}</span>
                </p>
                <p className="edu-gpa"><strong>{edu.gpa}</strong></p>
                {edu.courses && (
                  <div className="edu-courses">
                    {edu.courses.map((course) => (
                      <span key={course}>{course}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
