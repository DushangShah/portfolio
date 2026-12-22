import { useRef } from 'react';
import { useTiltEffect } from '../hooks/useTiltEffect';

export default function About() {
  const tiltRef = useRef<HTMLDivElement>(null);
  useTiltEffect(tiltRef);
  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="section-label">
          <span className="label-number">01</span>
          <span className="label-line" />
          <span className="label-text">About Me</span>
        </div>
        <div className="about-grid">
          <div className="about-text">
            <h2 className="about-heading">
              Bridging the gap between <span className="highlight">raw data</span>{' '}
              and <span className="highlight">business decisions</span>.
            </h2>
            <p>
              I'm a data professional with a passion for building systems that make
              complex data accessible and actionable. With over 3 years of hands-on
              experience as a Data Engineer at Techie Brothers in India, I've designed
              pipelines processing millions of records, built executive dashboards,
              and optimized cloud infrastructure on AWS.
            </p>
            <p>
              Now at Northeastern University, I'm deepening my expertise in cloud
              computing, machine learning, and advanced analytics while working as a
              Data Analyst &amp; Web Systems Intern at Realm Music Group in Boston, where
              I build dashboards, analyze user behavior, and integrate data across platforms.
            </p>
            <div className="about-highlights">
              <div className="highlight-item">
                <div className="highlight-icon"><i className="fas fa-database" /></div>
                <div>
                  <h4>Data Engineering</h4>
                  <p>ETL pipelines, PySpark, Airflow, Kafka</p>
                </div>
              </div>
              <div className="highlight-item">
                <div className="highlight-icon"><i className="fas fa-chart-line" /></div>
                <div>
                  <h4>Analytics &amp; Visualization</h4>
                  <p>Tableau, Power BI, Plotly, Streamlit</p>
                </div>
              </div>
              <div className="highlight-item">
                <div className="highlight-icon"><i className="fas fa-cloud" /></div>
                <div>
                  <h4>Cloud &amp; DevOps</h4>
                  <p>AWS (S3, Athena, Redshift, Lambda), Docker</p>
                </div>
              </div>
            </div>
          </div>
          <div className="about-image about-image-3d" ref={tiltRef}>
            <div className="image-frame">
              {/* Add your photo later: <img src="/profile-photo.png" alt="Dushang Shah" className="profile-photo" /> */}
              <div className="image-decoration" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
