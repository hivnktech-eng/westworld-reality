import React from 'react';
import { motion } from 'framer-motion';
import './AboutUs.css';
import teamImg from '../assets/team_placeholder.png'; 
import heroBg from '../assets/hero_bg.png'; // Reuse for editorial header

const AboutUs = () => {
  const processSteps = [
    {
      number: '01',
      title: 'Consultation',
      desc: 'We begin by understanding your vision, lifestyle requirements, and aesthetic preferences.'
    },
    {
      number: '02',
      title: 'Design & Curation',
      desc: 'Our architects draft a bespoke plan blending modern minimalism with unparalleled luxury.'
    },
    {
      number: '03',
      title: 'Execution',
      desc: 'Master craftsmen bring the design to life using the finest materials sourced globally.'
    },
    {
      number: '04',
      title: 'Handover',
      desc: 'We present you with a finished masterpiece that exceeds every expectation.'
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page about-page"
    >
      {/* Editorial Header */}
      <section className="about-editorial-header">
        <div className="container">
          <div className="about-header-grid">
            <div className="about-header-text">
              <span className="micro-label">The Vision</span>
              <motion.h1 
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="massive-title"
              >
                Redefining<br/>Luxury.
              </motion.h1>
              <motion.p 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="about-subtitle"
              >
                Westworld Reality isn't just about building homes; it's about curating a lifestyle for India's most discerning individuals. We blend architectural brilliance with minimalist elegance.
              </motion.p>
            </div>
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4, duration: 1 }}
              className="about-header-image"
            >
              <img src={heroBg} alt="Vision" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sleek Process Timeline */}
      <section className="section process-section-modern">
        <div className="container">
          <span className="micro-label">The Approach</span>
          <h2 className="section-title-left">How We Work</h2>
          
          <div className="timeline-container">
            {processSteps.map((step, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="timeline-item"
              >
                <div className="timeline-number">{step.number}</div>
                <div className="timeline-content">
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* High-Contrast Team Grid */}
      <section className="section team-section-modern">
        <div className="container">
          <span className="micro-label">Leadership</span>
          <h2 className="section-title-left">Our Team</h2>
          
          <div className="team-grid-modern">
            {[1, 2, 3].map((member, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="team-card-modern"
              >
                <div className="team-img-wrapper">
                  <img src={teamImg} alt={`Team Member ${member}`} className="bw-img" />
                </div>
                <div className="team-info-minimal">
                  <h3>Jane Doe</h3>
                  <span className="micro-label">Managing Director</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default AboutUs;
