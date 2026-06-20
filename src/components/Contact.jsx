import React from 'react';

const Contact = () => {
  return (
    <>
      <section id="contact" className="section contact">
        <div className="container">
          <p className="section-label" style={{ textAlign: 'center' }}>Get In Touch</p>
          <h2 className="section-title" style={{ textAlign: 'center' }}>
            Let's Work <span className="gradient-text">Together</span>
          </h2>
          <p className="contact-subtitle">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, my inbox is always open!
          </p>

          <div className="contact-links">
            <a href="mailto:nirbhavsharma.work@gmail.com" className="contact-card glass-card animate-fade-in-up">
              <div className="contact-icon email">✉️</div>
              <div className="contact-card-info">
                <p className="contact-card-label">Email</p>
                <p className="contact-card-value">nirbhavsharma.work@gmail.com</p>
              </div>
            </a>

            <a
              href="https://linkedin.com/in/nirbhav-sharma"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card glass-card animate-fade-in-up"
              style={{ animationDelay: '0.1s' }}
            >
              <div className="contact-icon linkedin">🔗</div>
              <div className="contact-card-info">
                <p className="contact-card-label">LinkedIn</p>
                <p className="contact-card-value">Nirbhav Sharma</p>
              </div>
            </a>

            <a href="tel:+918650351303" className="contact-card glass-card animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="contact-icon phone">📞</div>
              <div className="contact-card-info">
                <p className="contact-card-label">Phone</p>
                <p className="contact-card-value">+91 8650351303</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      <div className="footer">
        <p>
          Designed &amp; Built by Nirbhav Sharma with <span className="footer-heart">❤️</span>
        </p>
        <p>© 2026 All Rights Reserved</p>
      </div>
    </>
  );
};

export default Contact;
