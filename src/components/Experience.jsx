import React from 'react';

const Experience = () => {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <span className="section-label">Experience</span>
        <h2 className="section-title">
          Where I've <span className="gradient-text">Worked</span>
        </h2>

        <div className="timeline">
          <div className="timeline-item animate-fade-in-up">
            <div className="timeline-dot"></div>
            <div className="timeline-card glass-card">
              <span className="timeline-date">Jan 2025 — Feb 2025</span>
              <h3 className="timeline-role">Web Development Intern</h3>
              <h4 className="timeline-company">Cognifyz Technologies</h4>
              <div className="timeline-description">
                <ul>
                  <li>Developed responsive and user-friendly web applications using HTML, CSS, and JavaScript</li>
                  <li>Implemented interactive UI components and optimized page performance</li>
                  <li>Collaborated with the team to deliver projects following agile methodology</li>
                  <li>Gained hands-on experience with modern web development tools and best practices</li>
                </ul>
              </div>
              <div className="timeline-tech">
                <span>HTML</span>
                <span>CSS</span>
                <span>JavaScript</span>
                <span>React</span>
                <span>Git</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
