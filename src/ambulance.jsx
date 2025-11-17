import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './ambulance.css';

const Ambulance = () => {
  const [formData, setFormData] = useState({
    pickup: '',
    landmark: '',
    contact: '',
    urgency: 'immediate',
    needs: ''
  });
  const [eta, setEta] = useState('—');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Calculate ETA based on urgency
  const estimateETA = (urgency) => {
    if (urgency === 'immediate') return '6–12 min';
    if (urgency === 'urgent') return '15–30 min';
    return '30–60 min';
  };

  // Update ETA when urgency changes
  useEffect(() => {
    setEta(estimateETA(formData.urgency));
  }, [formData.urgency]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const showToastMessage = (msg) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3800);
  };

  const sendAlert = () => {
    showToastMessage('Alert sent — hospital team notified.');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { pickup, contact, urgency } = formData;

    if (!pickup.trim() || !contact.trim()) {
      alert('Please fill pickup address and contact number.');
      return;
    }

    // Update ETA based on urgency
    setEta(estimateETA(urgency));
    showToastMessage('Request submitted — ambulance en route (demo).');

    // TODO: Replace with real POST to backend
    // fetch('/api/ambulance', { 
    //   method: 'POST', 
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(formData) 
    // });

    // Reset form (optional)
    // setFormData({
    //   pickup: '',
    //   landmark: '',
    //   contact: '',
    //   urgency: 'immediate',
    //   needs: ''
    // });
  };

  return (
    <div className="ambulance-container">
      <div className="container" role="main" aria-labelledby="pageTitle">
        <header className="appbar">
          <div className="brand">
            <img src="/logo.jpg" alt="Arogya logo" />
            <div>Arogya Hospitals</div>
          </div>
          <Link to="/" className="back" aria-label="Back to home">
            <i className="fa-solid fa-arrow-left"></i> Home
          </Link>
        </header>

        <section className="main" aria-labelledby="pageTitle">
          <div className="hero">
            <div className="info">
              <span className="kicker">Emergency Service</span>
              <h1 id="pageTitle">Request Ambulance</h1>
              <p className="lead">
                Fast, coordinated ambulance dispatch — specify location, contact and level of care. Use Call Ambulance for immediate phone contact.
              </p>

              <ul className="benefits" aria-hidden="false">
                <li><strong>24/7</strong> on-call ambulance fleet with trained paramedics.</li>
                <li><strong>Priority routing</strong> and hospital pre-notification.</li>
                <li>Optional stretcher and oxygen-equipped vehicles.</li>
              </ul>

              <div className="meta" aria-hidden="false">
                <div className="eta">Estimated arrival: {eta}</div>
                <div className="small-note">Typical response time depends on traffic and location.</div>
              </div>
            </div>
          </div>
        </section>

        <aside className="form-wrap" aria-labelledby="formTitle">
          <h2 id="formTitle" style={{margin: '0 0 12px', color: 'var(--teal)'}}>Request Details</h2>

          <form className="request-form" onSubmit={handleSubmit} noValidate>
            <label htmlFor="pickup">Pickup address</label>
            <input 
              id="pickup" 
              name="pickup" 
              type="text" 
              value={formData.pickup}
              onChange={handleInputChange}
              placeholder="Street, area, city" 
              required 
            />

            <label htmlFor="landmark">Nearest landmark</label>
            <input 
              id="landmark" 
              name="landmark" 
              type="text" 
              value={formData.landmark}
              onChange={handleInputChange}
              placeholder="e.g. near central mall" 
            />

            <div className="row">
              <div className="col">
                <label htmlFor="contact">Contact number</label>
                <input 
                  id="contact" 
                  name="contact" 
                  type="tel" 
                  value={formData.contact}
                  onChange={handleInputChange}
                  placeholder="+91 9xxxxxxxxx" 
                  required 
                />
              </div>
              <div className="col">
                <label htmlFor="urgency">Urgency</label>
                <select 
                  id="urgency" 
                  name="urgency" 
                  value={formData.urgency}
                  onChange={handleInputChange}
                  required
                >
                  <option value="immediate">Immediate (critical)</option>
                  <option value="urgent">Urgent (serious)</option>
                  <option value="nonurgent">Non-urgent (transport)</option>
                </select>
              </div>
            </div>

            <label htmlFor="needs">Required equipment / notes</label>
            <textarea 
              id="needs" 
              name="needs" 
              value={formData.needs}
              onChange={handleInputChange}
              placeholder="e.g. stretcher, oxygen, wheelchair"
            />

            <div className="actions">
              <a href="tel:+919876543210" className="btn call" aria-label="Call ambulance now">
                <i className="fa-solid fa-phone"></i> Call Ambulance
              </a>
              <button 
                type="button" 
                className="btn alert" 
                onClick={sendAlert}
                aria-label="Send alert to hospital"
              >
                <i className="fa-solid fa-bell"></i> Send Alert
              </button>
              <button type="submit" className="btn secondary" aria-label="Submit request">
                Submit Request
              </button>
            </div>

            <div style={{marginTop: '8px', fontSize: '13px', color: '#5a6b68'}}>
              By submitting you agree our team may contact you to confirm details.
            </div>
          </form>
        </aside>
      </div>

      <div 
        className={`toast ${showToast ? 'show' : ''}`} 
        role="status" 
        aria-live="polite"
      >
        {toastMessage}
      </div>
    </div>
  );
};

export default Ambulance;