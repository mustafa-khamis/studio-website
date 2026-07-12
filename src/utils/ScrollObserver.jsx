export default function initScrollReveal() {
  const options = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15 // Trigger when 15% of the element is visible
  };

  const callback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Optional: stop observing once revealed if you only want it to animate once
        // observer.unobserve(entry.target); 
      }
    });
  };

  const observer = new IntersectionObserver(callback, options);
  
  const elements = document.querySelectorAll('.reveal-up, .reveal-fade');
  elements.forEach(el => observer.observe(el));
}
