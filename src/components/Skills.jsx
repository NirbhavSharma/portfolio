const skillCategories = [
  {
    name: 'Programming Languages',
    iconClass: 'code',
    emoji: '⌨️',
    tags: ['C', 'C++', 'Java', 'Python', 'JavaScript'],
  },
  {
    name: 'Frontend & Backend',
    iconClass: 'web',
    emoji: '🌐',
    tags: ['HTML', 'CSS', 'React', 'Node.js', 'Bootstrap'],
  },
  {
    name: 'AI & Data',
    iconClass: 'data',
    emoji: '🧠',
    tags: ['Machine Learning', 'CNN', 'Data Analysis', 'NumPy', 'Pandas'],
  },
  {
    name: 'Tools & Platforms',
    iconClass: 'tools',
    emoji: '🛠️',
    tags: ['Git', 'GitHub', 'VS Code', 'Jupyter', 'MongoDB', 'SQL'],
  },
];

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <p className="section-label">Technical Skills</p>
        <h2 className="section-title">
          My <span className="gradient-text">Tech Stack</span>
        </h2>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div
              key={category.name}
              className={`skill-category glass-card animate-fade-in-up delay-${(index + 1) * 100}`}
            >
              <div className={`skill-category-icon ${category.iconClass}`}>
                {category.emoji}
              </div>
              <h3>{category.name}</h3>
              <div className="skill-tags">
                {category.tags.map((tag) => (
                  <span key={tag} className="skill-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
