import React, { useEffect, useRef } from 'react';
import './Hero.css';

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const scrollValue = window.scrollY;
        // Simple parallax effect
        heroRef.current.style.transform = `translateY(${scrollValue * 0.4}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="hero-background">
        <div className="hero-image-container" ref={heroRef}>
          <img src="/1.webp" alt="Cinematic Nature Photography" className="hero-image" />
        </div>
        <div className="hero-overlay"></div>
      </div>
      
      <div className="hero-content">
        <div className="hero-bg-text" aria-hidden="true">
          IMAGE RWANDA
        </div>
        
        <div className="hero-text-content reveal-up">
          <h1 className="hero-title">
            Every Frame<br />
            <span className="italic-text">Tells a Story.</span>
          </h1>
          <p className="hero-subtitle">
            Professional photography and visual storytelling that transforms moments into timeless memories.
          </p>
          
          <div className="hero-ctas">
            <a href="#featured" className="cta-button primary-cta">View Portfolio</a>
            <a href="#contact" className="cta-button secondary-cta">Book a Session</a>
          </div>
        </div>
      </div>
      
      <a href="#about" className="scroll-indicator" aria-label="Scroll down">
        <span className="mouse">
          <span className="wheel"></span>
        </span>
      </a>
    </section>
  );
};

export default Hero;
