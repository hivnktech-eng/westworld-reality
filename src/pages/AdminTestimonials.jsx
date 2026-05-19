import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Edit2, Trash2, LogOut } from 'lucide-react';
import './Testimonials.css';

const AdminTestimonials = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginCreds, setLoginCreds] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');

  const [testimonials, setTestimonials] = useState([]);
  const [formData, setFormData] = useState({ id: null, name: '', role: '', text: '' });
  const [isEditing, setIsEditing] = useState(false);

  // Check for existing session in sessionStorage
  useEffect(() => {
    const session = sessionStorage.getItem('admin_auth');
    if (session === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      const stored = localStorage.getItem('westworld_testimonials');
      if (stored) {
        setTestimonials(JSON.parse(stored));
      }
    }
  }, [isAuthenticated]);

  const handleLoginChange = (e) => {
    setLoginCreds({ ...loginCreds, [e.target.name]: e.target.value });
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (loginCreds.username === 'admin' && loginCreds.password === 'admin123') {
      setIsAuthenticated(true);
      sessionStorage.setItem('admin_auth', 'true');
      setLoginError('');
    } else {
      setLoginError('Invalid ID or Password.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('admin_auth');
    setLoginCreds({ username: '', password: '' });
  };

  const saveToLocal = (data) => {
    setTestimonials(data);
    localStorage.setItem('westworld_testimonials', JSON.stringify(data));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.text) return;

    if (isEditing) {
      const updated = testimonials.map(t => (t.id === formData.id ? formData : t));
      saveToLocal(updated);
    } else {
      const newTestimonial = { ...formData, id: Date.now() };
      saveToLocal([newTestimonial, ...testimonials]);
    }

    setFormData({ id: null, name: '', role: '', text: '' });
    setIsEditing(false);
  };

  const handleEdit = (t) => {
    setFormData(t);
    setIsEditing(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (id) => {
    if(window.confirm("Are you sure you want to delete this testimonial?")) {
      const updated = testimonials.filter(t => t.id !== id);
      saveToLocal(updated);
    }
  };

  // Render Login Screen if not authenticated
  if (!isAuthenticated) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="page admin-login-page"
      >
        <div className="admin-login-container glass-dark">
          <h2>Admin Access</h2>
          <p>Please log in to manage testimonials.</p>
          {loginError && <p className="login-error">{loginError}</p>}
          <form onSubmit={handleLoginSubmit} className="admin-login-form">
            <div className="form-group">
              <label>Admin ID</label>
              <input type="text" name="username" value={loginCreds.username} onChange={handleLoginChange} required />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input type="password" name="password" value={loginCreds.password} onChange={handleLoginChange} required />
            </div>
            <button type="submit" className="btn btn-primary btn-full-width">Login</button>
          </form>
        </div>
      </motion.div>
    );
  }

  // Render Dashboard if authenticated
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page admin-page"
    >
      <section className="section">
        <div className="container">
          <div className="admin-header-flex">
            <h1 className="section-title">Admin: Manage Testimonials</h1>
            <button onClick={handleLogout} className="btn btn-outline btn-sm logout-btn">
              <LogOut size={16} /> Logout
            </button>
          </div>
          
          <div className="admin-container">
            {/* Form */}
            <div className="admin-form-container glass-dark">
              <h2>{isEditing ? 'Edit Testimonial' : 'Add New Testimonial'}</h2>
              <form onSubmit={handleSubmit} className="admin-form">
                <div className="form-group">
                  <label>Client Name</label>
                  <input type="text" name="name" value={formData.name} onChange={handleInputChange} required />
                </div>
                <div className="form-group">
                  <label>Role / Detail</label>
                  <input type="text" name="role" value={formData.role} onChange={handleInputChange} placeholder="e.g. CEO, Homeowner" />
                </div>
                <div className="form-group">
                  <label>Testimonial Text</label>
                  <textarea name="text" value={formData.text} onChange={handleInputChange} rows="4" required></textarea>
                </div>
                <div className="form-actions">
                  <button type="submit" className="btn btn-primary">
                    {isEditing ? 'Update Testimonial' : 'Add Testimonial'}
                  </button>
                  {isEditing && (
                    <button type="button" className="btn btn-outline" onClick={() => { setIsEditing(false); setFormData({ id: null, name: '', role: '', text: '' }); }}>
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* List */}
            <div className="admin-list">
              <h2>Current Testimonials</h2>
              <div className="admin-testimonials-grid">
                {testimonials.map((t) => (
                  <div key={t.id} className="admin-testimonial-card">
                    <p className="admin-t-text">"{t.text}"</p>
                    <h4>{t.name} <span className="admin-t-role">({t.role})</span></h4>
                    <div className="admin-actions">
                      <button onClick={() => handleEdit(t)} className="action-btn edit"><Edit2 size={16} /> Edit</button>
                      <button onClick={() => handleDelete(t.id)} className="action-btn delete"><Trash2 size={16} /> Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>
    </motion.div>
  );
};

export default AdminTestimonials;
