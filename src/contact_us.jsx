import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './contact_us.css';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [formMessage, setFormMessage] = useState({ show: false, text: '', success: false });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const showMessage = (text, success) => {
    setFormMessage({ show: true, text, success });
    setTimeout(() => setFormMessage({ show: false, text: '', success: false }), 4500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, subject, message } = formData;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!name || !email || !subject || !message) {
      showMessage("Please complete all required fields.", false);
      return;
    }
    if (!emailRegex.test(email)) {
      showMessage("Please enter a valid email address.", false);
      return;
    }

    setIsSubmitting(true);

    try {
      // Replace below with actual backend endpoint if available
      // await fetch('/api/contact', { 
      //   method: 'POST', 
      //   headers: {'content-type': 'application/json'}, 
      //   body: JSON.stringify(formData) 
      // });

      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 900));
      showMessage("Thank you — your message has been received. We'll respond shortly.", true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    } catch (err) {
      showMessage("Something went wrong. Please try again later.", false);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-us-page">
      <div className="container">
        <Link to="/" className="back-btn">
          <i className="fa-solid fa-arrow-left"></i> Back to Home
        </Link>

        <section className="hero fade-in" aria-labelledby="contact-hero-title">
          <div className="hero-left">
            <h1 id="contact-hero-title">We're here to help — get in touch</h1>
            <p>Call, email or send a message. For emergencies call our helpline immediately.</p>

            <div className="quick" role="list" aria-label="Quick actions">
              <a href="tel:+919123445678">
                <i className="fa-solid fa-phone"></i> +91 91234 45678
              </a>
              <a href="mailto:contact@arogyahospital.com">
                <i className="fa-solid fa-envelope"></i> Email Us
              </a>
              <Link to="/ambulance">
                <i className="fa-solid fa-ambulance"></i> Request Ambulance
              </Link>
            </div>
          </div>

          <div className="hero-illustration" aria-hidden="true"></div>
        </section>

        <div className="contact-grid">
          <div className="card contact-info" aria-label="Contact information">
            <h2>Contact Details</h2>
            <p>
              <i className="fa-solid fa-location-dot"></i> 
              Arogya Hospital, Sector 12, Delhi, India
            </p>
            <p>
              <i className="fa-solid fa-phone"></i> 
              <a href="tel:+919123445678" style={{color: 'var(--brand-600)', textDecoration: 'none', fontWeight: '800'}}>
                +91 91234 45678
              </a>
            </p>
            <p>
              <i className="fa-solid fa-envelope"></i> 
              <a href="mailto:contact@arogyahospital.com" style={{color: 'var(--muted)', textDecoration: 'none'}}>
                contact@arogyahospital.com
              </a>
            </p>
            <p>
              <i className="fa-solid fa-clock"></i> 
              Emergency: 24/7 • Outpatient: Mon–Sat 9:00–20:00
            </p>

            <div style={{marginTop: '18px'}}>
              <div className="small-card">
                <i className="fa-solid fa-user-doctor"></i>
                <div>
                  <div style={{fontWeight: '800', color: 'var(--brand-600)'}}>Book Appointment</div>
                  <div style={{fontSize: '13px', color: 'var(--muted)'}}>Online or on-call</div>
                </div>
              </div>

              <div className="small-card" style={{marginTop: '12px'}}>
                <i className="fa-solid fa-kit-medical"></i>
                <div>
                  <div style={{fontWeight: '800', color: 'var(--brand-600)'}}>Facilities</div>
                  <div style={{fontSize: '13px', color: 'var(--muted)'}}>Emergency, ICU, Diagnostics</div>
                </div>
              </div>

              <div style={{marginTop: '18px'}}>
                <div style={{fontWeight: '700', color: 'var(--brand-600)', marginBottom: '8px'}}>Follow us</div>
                <div className="socials">
                  <a href="#" aria-label="Facebook">
                    <i className="fab fa-facebook-f"></i>
                  </a>
                  <a href="#" aria-label="Twitter">
                    <i className="fab fa-twitter"></i>
                  </a>
                  <a href="#" aria-label="Instagram">
                    <i className="fab fa-instagram"></i>
                  </a>
                  <a href="#" aria-label="LinkedIn">
                    <i className="fab fa-linkedin-in"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <aside className="right-rail">
            <div className="card contact-form" aria-labelledby="formTitle">
              <h2 id="formTitle">Send us a message</h2>
              <form onSubmit={handleSubmit} noValidate>
                <div className="grid">
                  <div className="form-group">
                    <input 
                      id="name" 
                      name="name" 
                      type="text" 
                      value={formData.name}
                      onChange={handleInputChange}
                      required 
                    />
                    <label htmlFor="name">Your name</label>
                  </div>
                  <div className="form-group">
                    <input 
                      id="email" 
                      name="email" 
                      type="email" 
                      value={formData.email}
                      onChange={handleInputChange}
                      required 
                    />
                    <label htmlFor="email">Email address</label>
                  </div>
                  <div className="form-group">
                    <input 
                      id="phone" 
                      name="phone" 
                      type="tel" 
                      value={formData.phone}
                      onChange={handleInputChange}
                    />
                    <label htmlFor="phone">Phone (optional)</label>
                  </div>
                  <div className="form-group">
                    <input 
                      id="subject" 
                      name="subject" 
                      type="text" 
                      value={formData.subject}
                      onChange={handleInputChange}
                      required 
                    />
                    <label htmlFor="subject">Subject</label>
                  </div>
                  <div className="form-group" style={{gridColumn: '1/-1'}}>
                    <textarea 
                      id="message" 
                      name="message" 
                      value={formData.message}
                      onChange={handleInputChange}
                      required 
                    />
                    <label htmlFor="message">Message</label>
                  </div>
                </div>

                <button type="submit" disabled={isSubmitting} aria-label="Send message">
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
                
                {formMessage.show && (
                  <div 
                    className="form-message" 
                    role="status" 
                    aria-live="polite"
                    style={{
                      background: formMessage.success ? '#d4edda' : '#fdecea',
                      color: formMessage.success ? '#155724' : '#7a1f1f'
                    }}
                  >
                    {formMessage.text}
                  </div>
                )}
              </form>
            </div>

            <div className="card">
              <h2>Visit / Map</h2>
              <div className="map" aria-hidden="false">
                <iframe 
                  src="https://www.google.com/maps?q=28.6139,77.2090&output=embed" 
                  width="100%" 
                  height="100%" 
                  style={{border: '0'}} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade" 
                  title="Arogya Hospital location"
                />
              </div>

              <div style={{marginTop: '12px', fontSize: '13px', color: 'var(--muted)'}}>
                <strong>Address:</strong> Arogya Hospital, Sector 12, Delhi, 110001<br />
                <strong>Parking:</strong> Visitor parking available • Wheelchair access
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;