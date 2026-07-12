import React from 'react';
import './Gallery.css';

const galleryImages = [
  { src: '/2.webp', alt: 'Gallery Image 1', className: 'tall' },
  { src: '/5.webp', alt: 'Gallery Image 2', className: 'wide' },
  { src: '/4.webp', alt: 'Gallery Image 3', className: 'square' },
  { src: '/6.webp', alt: 'Gallery Image 4', className: 'tall' },
  { src: '/3.webp', alt: 'Gallery Image 5', className: 'wide' }
];

const Gallery = () => {
  return (
    <section className="gallery section-padding" id="gallery">
      <div className="gallery-container">
        <div className="gallery-header reveal-up">
          <h2 className="section-title">
            The <span className="italic-text">Archive.</span>
          </h2>
          <p className="gallery-intro">
            A curated selection of our favorite moments captured in time.
          </p>
        </div>
        
        <div className="gallery-grid">
          {galleryImages.map((img, index) => (
            <div 
              key={index} 
              className={`gallery-item ${img.className} reveal-fade`}
              style={{ transitionDelay: `${(index % 3) * 150}ms` }}
            >
              <img 
                src={img.src} 
                alt={img.alt} 
                loading="lazy" 
                className="gallery-img" 
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
