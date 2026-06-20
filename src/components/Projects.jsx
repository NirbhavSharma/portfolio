import React from 'react';

const projectsData = [
  {
    emoji: '🌲🔥',
    gradient: 'linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)',
    type: 'Machine Learning',
    title: 'Forest Fire Detection System',
    desc: 'Built a machine learning model using Convolutional Neural Networks (CNN) to detect forest fires from satellite and aerial imagery. Implemented image preprocessing, data augmentation, and model optimization to achieve high accuracy in early fire detection.',
    stack: ['Python', 'TensorFlow', 'CNN', 'OpenCV', 'NumPy'],
  },
  {
    emoji: '🌐',
    gradient: 'linear-gradient(135deg, #06b6d4 0%, #22c55e 100%)',
    type: 'Web Development',
    title: 'Portfolio Website',
    desc: 'Designed and developed a modern, responsive portfolio website using React and vanilla CSS. Features include smooth animations, glassmorphism design, dark mode, and a fully responsive layout optimized for all devices.',
    stack: ['React', 'CSS', 'JavaScript', 'Vite'],
  },
  {
    emoji: '📊',
    gradient: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
    type: 'Data Analysis',
    title: 'Data Visualization Dashboard',
    desc: 'Created an interactive dashboard for visualizing complex datasets with dynamic charts, filters, and real-time data updates. Built with modern web technologies for a seamless analytical experience.',
    stack: ['Python', 'Pandas', 'JavaScript', 'Chart.js'],
  },
];

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
      <span className="section-label">Projects</span>
      <h2 className="section-title">
        Featured <span className="gradient-text">Projects</span>
      </h2>

      <div className="projects-grid">
        {projectsData.map((project, index) => (
          <div
            key={index}
            className="project-card glass-card animate-fade-in-up"
            style={{ animationDelay: `${index * 0.2}s` }}
          >
            <div className="project-image">
              <div
                style={{
                  background: project.gradient,
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '4rem',
                }}
              >
                {project.emoji}
              </div>
              <div className="project-overlay">
                <div className="project-links">
                  <span>View Details</span>
                </div>
              </div>
            </div>

            <div className="project-info">
              <span className="project-type">{project.type}</span>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.desc}</p>
              <div className="project-stack">
                {project.stack.map((tech, i) => (
                  <span key={i}>{tech}</span>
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

export default Projects;
