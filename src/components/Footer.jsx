import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { FaInstagram, FaFacebook, FaLinkedin } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-modern">
      <div className="footer-top">
        <div className="container">
          <div className="footer-grid">
            
            <div className="footer-col brand-col">
              <span className="micro-label">About</span>
              <p className="footer-desc">
                Elevating the Indian real estate landscape with premium, aesthetic, and architectural masterpieces.
              </p>
              <div className="social-icons">
                <a href="#" aria-label="Instagram"><FaInstagram size={20} /></a>
                <a href="#" aria-label="Facebook"><FaFacebook size={20} /></a>
                <a href="#" aria-label="LinkedIn"><FaLinkedin size={20} /></a>
              </div>
            </div>

            <div className="footer-col links-col">
              <span className="micro-label">Navigation</span>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/portfolio">Portfolio</Link></li>
                <li><Link to="/testimonials">Testimonials</Link></li>
              </ul>
            </div>

            <div className="footer-col contact-col">
              <span className="micro-label">Contact</span>
              <div className="contact-item">
                <a href="https://wa.me/916353195787" target="_blank" rel="noreferrer">+91 6353195787</a>
              </div>
              <div className="contact-item">
                <a href="mailto:niharikasoni009@gmail.com">niharikasoni009@gmail.com</a>
              </div>
              <div className="contact-item">
                <span>Premium Business Hub, India</span>
              </div>
            </div>

            <div className="footer-col newsletter-col">
              <span className="micro-label">Newsletter</span>
              <p>Stay updated on our latest projects.</p>
              <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder="Email Address" required />
                <button type="submit" aria-label="Subscribe"><ArrowRight size={20} /></button>
              </form>
            </div>

          </div>
        </div>
      </div>

      <div className="footer-mega-brand">
        <div className="container">
          <h2>WESTWORLD</h2>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container bottom-flex">
          <p>&copy; {new Date().getFullYear()} Westworld Reality. All rights reserved.</p>
          <div className="bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <Link to="/admin" className="admin-link">Admin Login</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
