import { useState, useEffect } from 'react';

const strings = [
  'AI & ML Enthusiast',
  'Full-Stack Developer',
  'Computer Science Student',
  'Problem Solver',
];

function Hero() {
  const [text, setText] = useState('');
  const [stringIndex, setStringIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = strings[stringIndex];
    let timeout;

    if (!isDeleting && text === current) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setStringIndex((prev) => (prev + 1) % strings.length);
    } else {
      const delay = isDeleting ? 50 : 100;
      timeout = setTimeout(() => {
        setText(
          isDeleting
            ? current.substring(0, text.length - 1)
            : current.substring(0, text.length + 1)
        );
      }, delay);
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, stringIndex]);

  return (
    <section className="hero">
      <div className="hero-bg">
        <img src="/hero-bg.png" alt="background" />
      </div>

      <div className="hero-orb hero-orb-1"></div>
      <div className="hero-orb hero-orb-2"></div>
      <div className="hero-orb hero-orb-3"></div>

      <div className="container">
        <div className="hero-content">
          <div className="animate-fade-in-up delay-100">
            <div className="hero-badge">
              <span className="status-dot"></span>
              Open to Opportunities
            </div>
          </div>

          <h1 className="hero-name animate-fade-in-up delay-200">
            Nirbhav <span className="gradient-text">Sharma</span>
          </h1>

          <p className="hero-title animate-fade-in-up delay-300">
            I&apos;m a <span className="typing-text">{text}</span>
          </p>

          <div className="hero-actions animate-fade-in-up delay-400">
            <a href="#projects" className="btn-primary">
              View Projects
            </a>
            <a href="#contact" className="btn-secondary">Download CV</a>
          </div>
        </div>

        <div className="hero-visual animate-fade-in-right delay-300">
          <div className="hero-avatar-container">
            <img
              src="/profile-avatar.png"
              alt="Nirbhav Sharma"
              className="hero-avatar"
            />
            <div className="avatar-ring"></div>
            <div className="avatar-ring avatar-ring-2"></div>
            <div className="orbit-dot orbit-dot-1"></div>
            <div className="orbit-dot orbit-dot-2"></div>
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="scroll-mouse"></div>
        <span>scroll down</span>
      </div>
    </section>
  );
}

export default Hero;
