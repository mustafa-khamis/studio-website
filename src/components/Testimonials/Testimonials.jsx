import React, { useState, useEffect } from 'react';
import './Testimonials.css';

const testimonials = [
  {
    quote: "Their work is nothing short of breathtaking. They managed to capture the soul of the landscape in a way we never thought possible.",
    author: "Elena Rossi",
    role: "Creative Director, VOGUE Nature"
  },
  {
    quote: "The professionalism and artistic vision they brought to our commercial shoot elevated our entire brand identity.",
    author: "David Chen",
    role: "CEO, Horizon Outdoors"
  },
  {
    quote: "Working with IMAGE RWANDA Studio was a cinematic experience in itself. The final photos belong in a museum.",
    author: "Sarah Jenkins",
    role: "Independent Filmmaker"
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  const handleNext = () => {
    setIsFading(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
      setIsFading(false);
    }, 500);
  };

  const handleDotClick = (index) => {
    if (index === currentIndex) return;
    setIsFading(true);
    setTimeout(() => {
      setCurrentIndex(index);
      setIsFading(false);
    }, 500);
  };

  return (
    <section className="testimonials section-padding">
      <div className="testimonials-container reveal-up">
        <div className="quote-icon">"</div>
        
        <div className={`testimonial-content ${isFading ? 'fade-out' : 'fade-in'}`}>
          <p className="testimonial-quote">{testimonials[currentIndex].quote}</p>
          <div className="testimonial-author-info">
            <h5 className="testimonial-author">{testimonials[currentIndex].author}</h5>
            <span className="testimonial-role">{testimonials[currentIndex].role}</span>
          </div>
        </div>
        
        <div className="testimonial-controls">
          {testimonials.map((_, index) => (
            <button 
              key={index} 
              className={`dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => handleDotClick(index)}
              aria-label={`Go to testimonial ${index + 1}`}
            ></button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
