import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import './ContactUs.css';

const ContactUs = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate sending email/inquiry
    setStatus('Sending...');
    setTimeout(() => {
      setStatus('Thank you for your inquiry. Our team will contact you shortly.');
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 1500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page contact-page"
    >
      <section className="contact-header">
        <div className="container">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="page-title"
          >
            Get In Touch
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="page-subtitle"
          >
            We invite you to discover the Westworld Reality experience. Reach out to discuss your real estate aspirations.
          </motion.p>
        </div>
      </section>

      <section className="section contact-section">
        <div className="container">
          <div className="contact-container">
            {/* Contact Info */}
            <motion.div 
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="contact-info"
            >
              <h2>Contact Information</h2>
              <p className="contact-info-desc">Our advisors are available to provide bespoke guidance and answer any inquiries you may have.</p>
              
              <div className="info-item">
                <div className="info-icon"><Phone size={20} /></div>
                <div>
                  <h4>Phone</h4>
                  <p>+91 6353195787</p>
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-icon"><Mail size={20} /></div>
                <div>
                  <h4>Email</h4>
                  <p><a href="mailto:niharikasoni009@gmail.com">niharikasoni009@gmail.com</a></p>
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-icon"><MapPin size={20} /></div>
                <div>
                  <h4>Office</h4>
                  <p>Premium Business Hub, India</p>
                </div>
              </div>
              
              <div className="whatsapp-cta">
                <a href="https://wa.me/916353195787" target="_blank" rel="noreferrer" className="btn btn-whatsapp">
                  <MessageCircle size={20} /> Chat on WhatsApp
                </a>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div 
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="contact-form-container"
            >
              <h2>Send an Inquiry</h2>
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label>Full Name</label>
                  <input type="text" name="name" value={formData.name} onChange={handleInputChange} required />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" name="email" value={formData.email} onChange={handleInputChange} required />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} required />
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea name="message" value={formData.message} onChange={handleInputChange} rows="5" required></textarea>
                </div>
                <button type="submit" className="btn btn-primary" disabled={status === 'Sending...'}>
                  {status === 'Sending...' ? 'Sending...' : 'Submit Inquiry'}
                </button>
                {status && status !== 'Sending...' && <p className="success-msg">{status}</p>}
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default ContactUs;
