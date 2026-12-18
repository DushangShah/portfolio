import { EXPERIENCE } from '../data/content';

export default function Experience() {
  return (
    <section className="section experience" id="experience">
      <div className="container">
        <div className="section-label">
          <span className="label-number">02</span>
          <span className="label-line" />
          <span className="label-text">Experience</span>
        </div>
        <h2 className="section-heading">Where I've Worked</h2>

        <div className="timeline">
          {EXPERIENCE.map((job) => (
            <div className="timeline-item" data-animate key={job.id}>
              <div className="timeline-marker">
                {job.current && <div className="marker-pulse" />}
              </div>
              <div className="timeline-card">
                {job.current && <div className="card-badge current">Current</div>}
                <div className="card-header">
                  <h3>{job.role}</h3>
                  <h4><i className="fas fa-building" /> {job.company}</h4>
                  <p className="card-meta">
                    <span><i className="fas fa-map-marker-alt" /> {job.location}</span>
                    <span><i className="fas fa-calendar-alt" /> {job.dateRange}</span>
                  </p>
                </div>
                <ul className="card-list">
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <div className="card-tags">
                  {job.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
