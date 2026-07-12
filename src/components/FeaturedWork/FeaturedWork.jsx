import React from 'react';
import './FeaturedWork.css';

const FeaturedWork = () => {
  return (
    <section className="featured section-padding" id="featured">
      <div className="featured-container">
        <div className="featured-header reveal-up">
          <h2 className="section-title">
            Selected <span className="italic-text">Works.</span>
          </h2>
          <a href="#gallery" className="view-all-link">View Full Gallery &rarr;</a>
        </div>
        
        <div className="featured-content">
          <div className="featured-main reveal-up">
            <div className="image-hover-wrapper">
              <img src="/1.webp" alt="Featured Portfolio Item" className="featured-img" />
              <div className="image-overlay">
                <span className="project-category">Editorial</span>
                <h3 className="project-title">Silent Echoes</h3>
              </div>
            </div>
          </div>
          
          <div className="featured-secondary">
            <div className="featured-item reveal-up" style={{ transitionDelay: '100ms' }}>
              <div className="image-hover-wrapper">
                <img src="/3.webp" alt="Featured Item 2" className="featured-img" />
                <div className="image-overlay">
                  <span className="project-category">Nature</span>
                  <h3 className="project-title">Awakening</h3>
                </div>
              </div>
            </div>
            <div className="featured-item reveal-up" style={{ transitionDelay: '200ms' }}>
              <div className="image-hover-wrapper">
                <img src="/4.webp" alt="Featured Item 3" className="featured-img" />
                <div className="image-overlay">
                  <span className="project-category">Commercial</span>
                  <h3 className="project-title">The Horizon</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedWork;
