import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <section className="contact section-padding" id="contact">
      <div className="contact-container">
        <div className="contact-header reveal-up">
          <h2 className="section-title">
            Let's Create Something <br />
            <span className="italic-text">Beautiful Together.</span>
          </h2>
          <p className="contact-intro">
            Whether you have a specific project in mind or just want to explore possibilities, we'd love to hear from you.
          </p>
        </div>
        
        <div className="contact-grid">
          <div className="contact-form-wrapper reveal-up" style={{ transitionDelay: '100ms' }}>
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <input type="text" id="name" placeholder="Your Name" required />
              </div>
              <div className="form-group">
                <input type="email" id="email" placeholder="Your Email" required />
              </div>
              <div className="form-group">
                <select id="inquiry" required defaultValue="">
                  <option value="" disabled>Subject of Inquiry</option>
                  <option value="photography">Photography</option>
                  <option value="videography">Videography</option>
                  <option value="commercial">Commercial</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <textarea id="message" rows="4" placeholder="Tell us about your project" required></textarea>
              </div>
              <button type="submit" className="submit-btn">Send Message</button>
            </form>
          </div>
          
          <div className="contact-info reveal-up" style={{ transitionDelay: '200ms' }}>
            <div className="info-block">
              <h4 className="info-title">Studio</h4>
              <p className="info-text">
                124 Creative District<br />
                Artisan Valley, AV 90210
              </p>
            </div>
            
            <div className="info-block">
              <h4 className="info-title">Contact</h4>
              <p className="info-text">
                <a href="mailto:hello@imaginationnature.com">hello@imaginationnature.com</a><br />
                <a href="tel:+15551234567">+1 (555) 123-4567</a>
              </p>
            </div>
            
            <div className="info-block">
              <h4 className="info-title">Follow</h4>
              <div className="social-links">
                <a href="#" aria-label="Instagram">Instagram</a>
                <a href="#" aria-label="Behance">Behance</a>
                <a href="#" aria-label="Vimeo">Vimeo</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
