import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <h2 className="footer-logo">CYOMORO</h2>
            <p className="footer-tagline">Every Frame Tells a Story.</p>
          </div>
          
          <div className="footer-links">
            <div className="footer-col">
              <h5 className="footer-col-title">Navigation</h5>
              <a href="#hero">Home</a>
              <a href="#featured">Portfolio</a>
              <a href="#about">About</a>
              <a href="#contact">Contact</a>
            </div>
            
            <div className="footer-col">
              <h5 className="footer-col-title">Services</h5>
              <a href="#services">Photography</a>
              <a href="#services">Videography</a>
              <a href="#services">Creative Direction</a>
            </div>
            
            <div className="footer-col">
              <h5 className="footer-col-title">Legal</h5>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Cyomoro Videographer & Photographe. All rights reserved.</p>
          <p className="footer-credit">Designed for Excellence.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
