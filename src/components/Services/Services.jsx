import React from 'react';
import './Services.css';

const services = [
  {
    id: '01',
    title: 'Photography',
    description: 'Cinematic visual storytelling capturing the raw beauty of nature and human emotion.',
  },
  {
    id: '02',
    title: 'Videography',
    description: 'Immersive motion pictures that bring moments to life with breathtaking clarity.',
  },
  {
    id: '03',
    title: 'Creative Direction',
    description: 'Comprehensive visual strategies for brands seeking a deeper connection with their audience.',
  },
  {
    id: '04',
    title: 'Nature Expeditions',
    description: 'Guided photographic journeys into the most pristine environments on Earth.',
  }
];

const Services = () => {
  return (
    <section className="services section-padding" id="services">
      <div className="services-container">
        <div className="services-header reveal-up">
          <h2 className="section-title">
            Our <span className="italic-text">Expertise.</span>
          </h2>
          <p className="services-intro">
            We specialize in crafting visual narratives that transcend the ordinary. Our multidisciplinary approach ensures every frame is a masterpiece.
          </p>
        </div>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div 
              key={service.id} 
              className="service-card reveal-up"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="service-number">{service.id}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.description}</p>
              <div className="service-line"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
