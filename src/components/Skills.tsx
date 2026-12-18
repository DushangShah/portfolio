import { SKILLS } from '../data/content';

export default function Skills() {
  return (
    <section className="section skills" id="skills">
      <div className="container">
        <div className="section-label">
          <span className="label-number">04</span>
          <span className="label-line" />
          <span className="label-text">Skills</span>
        </div>
        <h2 className="section-heading">My Tech Stack</h2>
        <div className="skills-grid">
          {SKILLS.map((category) => (
            <div className="skill-category" data-animate key={category.id}>
              <div className="skill-icon"><i className={`fas ${category.icon}`} /></div>
              <h3>{category.title}</h3>
              <div className="skill-tags">
                {category.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
