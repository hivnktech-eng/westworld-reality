import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Home.css';
import heroBg from '../assets/hero_bg.png';
import featured1 from '../assets/featured_1.png';

const Home = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem('westworld_testimonials');
    if (stored) {
      setTestimonials(JSON.parse(stored).slice(0, 3)); // Get top 3
    } else {
      // Default fallback if empty
      setTestimonials([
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
        }
      ]);
    }
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="home-page-hybrid"
    >
      {/* Editorial Hero Section (Restored) */}
      <section className="hero-editorial">
        <motion.div 
          className="hero-bg-container"
          style={{ y, opacity }}
        >
          <img src={heroBg} alt="Luxury Real Estate" className="hero-img-zoom" />
          <div className="hero-gradient-overlay"></div>
        </motion.div>
        
        <div className="hero-content-bottom">
          <div className="container">
            <div className="hero-text-wrapper">
              <motion.span 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="micro-label"
              >
                The Pinnacle of
              </motion.span>
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 1, ease: [0.25, 1, 0.5, 1] }}
                className="hero-title-massive"
              >
                Modern<br />Luxury Living
              </motion.h1>
            </div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 1 }}
              className="hero-meta"
            >
              <p className="hero-subtitle">
                Aesthetic minimalism meets architectural mastery for India's elite.
              </p>
              <Link to="/portfolio" className="btn btn-outline btn-hero">
                Explore Portfolio
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="content-bg-wrap">
        
        {/* Brands / Partners Section */}
        <section className="section brands-section">
          <div className="container">
            <div className="brands-header">
              <span className="micro-label">Trusted By</span>
              <p>Partners & Developers We've Worked With</p>
            </div>
            <div className="brands-marquee">
              <div className="brands-track">
                {/* Simulated Brand Logos using Text for clean look */}
                <span>LODHA GROUP</span>
                <span>OBEROI REALTY</span>
                <span>GODREJ PROPERTIES</span>
                <span>DLF LUXURY</span>
                <span>HINDANBOURG</span>
                <span>PRESTIGE ESTATES</span>
                {/* Duplicate for infinite scroll effect */}
                <span>LODHA GROUP</span>
                <span>OBEROI REALTY</span>
                <span>GODREJ PROPERTIES</span>
                <span>DLF LUXURY</span>
                <span>HINDANBOURG</span>
                <span>PRESTIGE ESTATES</span>
              </div>
            </div>
          </div>
        </section>

        {/* Symmetrical Philosophy Section (Classic) */}
        <section className="section philosophy-classic">
          <div className="container">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8 }}
              className="philosophy-content-center"
            >
              <span className="section-kicker">Our Philosophy</span>
              <h2 className="section-title-classic">Crafting Spaces That Inspire</h2>
              <p className="philosophy-text">
                At Westworld Reality, we believe that a home is more than just a physical structure; it is a sanctuary that reflects your success, taste, and aspirations. 
                Our projects combine timeless design with modern functionality, offering an unparalleled living experience across India's most prestigious locations.
              </p>
              <Link to="/about" className="link-arrow-classic">
                Discover Our Story <ArrowRight size={18} />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Clean Split Featured Section (Classic) */}
        <section className="section featured-classic">
          <div className="container">
            <div className="featured-header-center">
              <span className="section-kicker">Showcase</span>
              <h2 className="section-title-classic">Featured Masterpiece</h2>
            </div>
            
            <div className="featured-split-layout">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="featured-image-classic"
              >
                <img src={featured1} alt="The Skyline Penthouse" />
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="featured-details-classic"
              >
                <span className="featured-location-classic">Mumbai, Maharashtra</span>
                <h3>The Skyline Penthouse</h3>
                <p className="featured-desc-classic">
                  An exquisite display of minimalist design and expansive spaces. This penthouse offers panoramic views of the city skyline, featuring bespoke interiors, state-of-the-art smart home integration, and a seamless blend of natural textures.
                </p>
                
                <div className="featured-features-grid">
                  <div className="feature-item">
                    <strong>4</strong>
                    <span>Bedrooms</span>
                  </div>
                  <div className="feature-item">
                    <strong>5</strong>
                    <span>Bathrooms</span>
                  </div>
                  <div className="feature-item">
                    <strong>Yes</strong>
                    <span>Private Pool</span>
                  </div>
                  <div className="feature-item">
                    <strong>Custom</strong>
                    <span>Interiors</span>
                  </div>
                </div>
                
                <Link to="/portfolio" className="btn btn-outline btn-full-width">View Property Details</Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Home Testimonials Section */}
        <section className="section home-testimonials-section">
          <div className="container">
            <div className="home-testimonials-header">
              <span className="section-kicker">Voices</span>
              <h2 className="section-title-classic">Client Stories</h2>
            </div>
            
            <div className="home-testimonials-grid">
              {testimonials.map((t, index) => (
                <motion.div 
                  key={t.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="home-testimonial-card"
                >
                  <div className="massive-quote-mark-home">"</div>
                  <p className="home-testimonial-text">"{t.text}"</p>
                  <div className="home-testimonial-author">
                    <h4>{t.name}</h4>
                    <span className="micro-label">{t.role}</span>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="home-testimonials-action">
              <Link to="/testimonials" className="btn btn-outline">Read All Stories</Link>
            </div>
          </div>
        </section>

      </div>
    </motion.div>
  );
};

export default Home;
