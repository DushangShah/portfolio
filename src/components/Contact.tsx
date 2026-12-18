import { CONTACT_LINKS } from '../data/content';

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="container">
        <div className="section-label">
          <span className="label-number">06</span>
          <span className="label-line" />
          <span className="label-text">Contact</span>
        </div>
        <div className="contact-content">
          <h2 className="contact-heading">Let's Build Something <span className="highlight">Together</span></h2>
          <p className="contact-text">
            I'm currently open to Data Engineering, Data Analyst, and Analytics roles.
            Whether you have a question or just want to say hi, feel free to reach out!
          </p>
          <div className="contact-links">
            {CONTACT_LINKS.map((link) => (
              <a
                href={link.href}
                className="contact-card"
                data-animate
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                key={link.id}
              >
                <i className={link.icon} />
                <span>{link.label}</span>
              </a>
            ))}
          </div>
          <a href="mailto:shah.dus@northeastern.edu" className="btn btn-primary btn-lg">
            <span>Say Hello</span>
            <i className="fas fa-paper-plane" />
          </a>
        </div>
      </div>
    </section>
  );
}
