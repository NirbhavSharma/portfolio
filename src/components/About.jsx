import React from 'react';

const stats = [
  { number: '3+', label: 'Projects Built' },
  { number: '5+', label: 'Technologies' },
  { number: '1', label: 'Internship' },
  { number: '2026', label: 'Graduating' },
];

const infoItems = [
  { label: 'Name', value: 'Nirbhav Sharma' },
  { label: 'Location', value: 'Greater Noida, India' },
  { label: 'Degree', value: 'B.Tech CSE (AI)' },
  { label: 'Languages', value: 'English, Hindi' },
];

function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="about-stats animate-fade-in-left">
          {stats.map((stat, index) => (
            <div className="stat-card glass-card" key={index}>
              <span className="stat-number">{stat.number}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="animate-fade-in-right">
          <span className="section-label">About Me</span>
          <h2 className="section-title">
            Passionate About <span className="gradient-text">AI &amp; Technology</span>
          </h2>
          <p className="about-description">
            I am a B.Tech Computer Science student specializing in Artificial
            Intelligence at IIMT College of Engineering, Greater Noida. With a
            strong foundation in programming, web development, and machine
            learning, I am passionate about building innovative solutions that
            leverage the power of AI to solve real-world problems.
          </p>

          <div className="about-info-grid animate-fade-in-up">
            {infoItems.map((item, index) => (
              <div className="info-item" key={index}>
                <span className="info-label">{item.label}</span>
                <span className="info-value">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
