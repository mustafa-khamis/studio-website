import React from 'react';
import './WhyChooseUs.css';

const features = [
  {
    title: 'Creative Vision',
    desc: 'We see the world differently, finding extraordinary compositions in ordinary settings.'
  },
  {
    title: 'Attention to Detail',
    desc: 'Every pixel is scrutinized. Our post-production process is rigorous and uncompromising.'
  },
  {
    title: 'Professional Editing',
    desc: 'We employ industry-leading techniques to ensure natural colors and breathtaking clarity.'
  },
  {
    title: 'Modern Equipment',
    desc: 'Utilizing the latest in cinema cameras and medium format photography for unmatched quality.'
  },
  {
    title: 'Personalized Experience',
    desc: 'Every project is tailored to the unique narrative and vision of our clients.'
  },
  {
    title: 'Natural Storytelling',
    desc: 'We capture authentic emotions and untamed landscapes without heavy manipulation.'
  }
];

const WhyChooseUs = () => {
  return (
    <section className="why-us section-padding">
      <div className="why-us-container">
        <div className="why-us-left reveal-up">
          <h2 className="section-title">
            The Studio <br />
            <span className="italic-text">Difference.</span>
          </h2>
          <p className="why-us-intro">
            We don't just take pictures; we craft legacies. Our commitment to excellence is reflected in every step of our process, from pre-production to the final delivery.
          </p>
        </div>
        
        <div className="why-us-right">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="feature-item reveal-up"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <h4 className="feature-title">{feature.title}</h4>
              <p className="feature-desc">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
