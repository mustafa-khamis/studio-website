import React from 'react';
import './About.css';

const About = () => {
  return (
    <section className="about section-padding" id="about">
      <div className="about-container">
        <div className="about-image-wrapper reveal-up">
          <img src="/2.webp" alt="Studio behind the scenes" className="about-image" />
          <div className="about-badge">
            Est. 2011
          </div>
        </div>
        
        <div className="about-content reveal-up">
          <h2 className="section-title">
            Redefining <br />
            <span className="italic-text">Visual Art.</span>
          </h2>
          
          <div className="about-text">
            <p>
              IMAGINATION NATURE STUDIO was founded on a simple premise: nature provides the most spectacular canvas, and we are merely its curators. For over a decade, we have traveled the globe capturing the raw, unfiltered beauty of the natural world and translating it into cinematic visual stories.
            </p>
            <p>
              Our approach blends classical photographic techniques with modern digital artistry. We believe that a photograph should not just capture a moment, but evoke an emotion, tell a story, and transport the viewer to the exact second the shutter clicked.
            </p>
          </div>
          
          <div className="about-stats">
            <div className="stat-item">
              <span className="stat-number">15+</span>
              <span className="stat-label">Years of Excellence</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">400+</span>
              <span className="stat-label">Projects Completed</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">25</span>
              <span className="stat-label">Industry Awards</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
