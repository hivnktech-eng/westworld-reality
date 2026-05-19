import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, ArrowUpRight } from 'lucide-react';
import './Portfolio.css';
import featured1 from '../assets/featured_1.png';

const Portfolio = () => {
  const projects = [
    {
      id: 1,
      title: 'The Skyline Penthouse',
      location: 'Mumbai, Maharashtra',
      type: 'Completed',
      img: featured1,
      size: 'large'
    },
    {
      id: 2,
      title: 'Azure Villas',
      location: 'Goa, India',
      type: 'Ongoing',
      img: featured1,
      size: 'medium'
    },
    {
      id: 3,
      title: 'Emerald Heights',
      location: 'Pune, Maharashtra',
      type: 'Completed',
      img: featured1,
      size: 'medium'
    },
    {
      id: 4,
      title: 'The Onyx Residency',
      location: 'Delhi NCR',
      type: 'Upcoming',
      img: featured1,
      size: 'large'
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page portfolio-page-modern"
    >
      <section className="portfolio-header-modern">
        <div className="container">
          <span className="micro-label">Selected Works</span>
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="massive-title"
          >
            Portfolio.
          </motion.h1>
        </div>
      </section>

      <section className="section portfolio-grid-section-modern">
        <div className="container">
          <div className="portfolio-grid-modern">
            {projects.map((project, index) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: (index % 2) * 0.2 }}
                className={`portfolio-card-modern ${project.size}`}
              >
                <div className="portfolio-img-wrapper">
                  <img src={project.img} alt={project.title} />
                  <div className="portfolio-hover-overlay">
                    <ArrowUpRight size={48} className="arrow-icon" />
                  </div>
                </div>
                <div className="portfolio-info-modern">
                  <div className="info-top">
                    <h3>{project.title}</h3>
                    <span className="micro-label status">{project.type}</span>
                  </div>
                  <div className="info-bottom">
                    <MapPin size={16} />
                    <span>{project.location}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Portfolio;
