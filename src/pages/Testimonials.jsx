import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './Testimonials.css';

const defaultTestimonials = [
  {
    id: 1,
    name: 'Rahul Sharma',
    role: 'CEO, Tech Innovators',
    text: 'Westworld Reality transformed our vision into an architectural marvel. Their attention to detail and commitment to minimalist luxury is unmatched.'
  },
  {
    id: 2,
    name: 'Priya Desai',
    role: 'Homeowner',
    text: 'Living in a Westworld property is an experience. The spaces are thoughtfully designed, ensuring a perfect balance of aesthetics and functionality.'
  },
  {
    id: 3,
    name: 'Vikram Singh',
    role: 'Real Estate Investor',
    text: 'Their ongoing projects showcase true innovation. Westworld Reality is setting a new benchmark for premium living spaces across the country.'
  }
];

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem('westworld_testimonials');
    if (stored) {
      setTestimonials(JSON.parse(stored));
    } else {
      setTestimonials(defaultTestimonials);
      localStorage.setItem('westworld_testimonials', JSON.stringify(defaultTestimonials));
    }
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page testimonials-page-modern"
    >
      <section className="testimonials-header-modern">
        <div className="container">
          <span className="micro-label">Voices</span>
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="massive-title"
          >
            Client<br/>Stories.
          </motion.h1>
        </div>
      </section>

      <section className="section testimonials-grid-section-modern">
        <div className="container">
          <div className="testimonials-grid-modern">
            {testimonials.map((t, index) => (
              <motion.div 
                key={t.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: (index % 2) * 0.2 }}
                className="testimonial-card-modern"
              >
                <div className="massive-quote-mark">"</div>
                <p className="testimonial-text-modern">{t.text}</p>
                <div className="testimonial-author-modern">
                  <h4>{t.name}</h4>
                  <span className="micro-label">{t.role}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Testimonials;
