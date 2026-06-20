import React from 'react';

const Education = () => {
  return (
    <section id="education" className="section education">
      <div className="container">
        <p className="section-label">Education</p>
        <h2 className="section-title">
          Academic <span className="gradient-text">Background</span>
        </h2>

        <div className="education-card glass-card animate-fade-in-up">
          <div className="education-icon">🎓</div>
          <div className="education-details">
            <h3>B.Tech in Computer Science &amp; Engineering</h3>
            <p className="institution">IIMT College of Engineering, Greater Noida</p>
            <p className="duration">2022 — 2026</p>
            <p className="coursework">
              Specialization in Artificial Intelligence • Data Structures &amp; Algorithms • Machine Learning • Web Development • Database Management Systems • Computer Networks
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
