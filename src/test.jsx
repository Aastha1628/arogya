import React, { useState, useEffect } from 'react';
import './test.css';

const Test = () => {
  const [services, setServices] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    serviceName: '',
    preferredDate: '',
    preferredTime: '',
    serviceCategory: 'diagnostic'
  });

  const SERVICES_KEY = 'smartclinic_services_v1';

  // Initialize services data
  useEffect(() => {
    const existing = localStorage.getItem(SERVICES_KEY);
    if (!existing) {
      const sampleData = [
        { id: '1', name: 'Complete Blood Count', category: 'diagnostic', type: 'test', description: 'Measures different components of blood including red cells, white cells, and platelets' },
        { id: '2', name: 'Lipid Profile', category: 'diagnostic', type: 'test', description: 'Measures cholesterol levels and triglycerides for heart health assessment' },
        { id: '3', name: 'MRI Scan', category: 'imaging', type: 'service', description: 'Magnetic Resonance Imaging for detailed internal body structure visualization' },
        { id: '4', name: 'CT Scan', category: 'imaging', type: 'service', description: 'Computed Tomography scan for cross-sectional imaging of body parts' },
        { id: '5', name: 'Annual Health Check Package', category: 'healthcheck', type: 'package', description: 'Comprehensive health assessment including all basic tests and doctor consultation' },
        { id: '6', name: 'Thyroid Function Test', category: 'diagnostic', type: 'test', description: 'Measures thyroid hormone levels to assess thyroid function' },
        { id: '7', name: 'Ultrasound Abdomen', category: 'imaging', type: 'service', description: 'Ultrasound imaging of abdominal organs including liver, kidneys, and pancreas' },
        { id: '8', name: 'Diabetes Screening Package', category: 'healthcheck', type: 'package', description: 'Comprehensive diabetes risk assessment and monitoring tests' }
      ];
      localStorage.setItem(SERVICES_KEY, JSON.stringify(sampleData));
      setServices(sampleData);
    } else {
      setServices(JSON.parse(existing));
    }
  }, []);

  // Filter services based on search and category
  const filteredServices = services.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         (service.description && service.description.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = activeCategory === 'all' || service.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const categoryLabel = (category) => {
    const labels = {
      diagnostic: 'Diagnostic Tests',
      imaging: 'Imaging & Scans',
      healthcheck: 'Health Packages'
    };
    return labels[category] || category;
  };

  const typeLabel = (type) => {
    const labels = {
      test: 'Lab Test',
      service: 'Service',
      package: 'Package'
    };
    return labels[type] || type;
  };

  const filterService = (category) => {
    setActiveCategory(category);
    setSearchQuery('');
  };

  const openBooking = () => {
    setShowBookingModal(true);
  };

  const closeBooking = () => {
    setShowBookingModal(false);
    setBookingForm({
      serviceName: '',
      preferredDate: '',
      preferredTime: '',
      serviceCategory: 'diagnostic'
    });
  };

  const handleBooking = () => {
    const { serviceName } = bookingForm;
    if (!serviceName.trim()) {
      alert('Please enter a service name');
      return;
    }
    alert('Booking submitted for: ' + serviceName);
    closeBooking();
  };

  const bookService = (id) => {
    const service = services.find(s => s.id === id);
    if (!service) return;
    alert('Booking requested for: ' + service.name);
  };

  const handleBookingFormChange = (field, value) => {
    setBookingForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="tests-services-page">
      <div className="container">
        <header className="page-header">
          <div className="brand-section">
            <div className="logo">SC</div>
            <div className="brand-info">
              <h1>Tests & Services</h1>
              <p className="page-subtitle">Explore our diagnostic tests, imaging services, and health packages</p>
            </div>
          </div>
          <div className="header-actions">
            <div className="user-info">Signed in as <strong>Aastha Sharma</strong></div>
            <button className="btn btn-outline">My Profile</button>
          </div>
        </header>

        <div className="layout-grid">
          <aside className="sidebar-section">
            <div className="sidebar-card">
              <div className="section-header">
                <strong>Categories</strong>
              </div>
              <div className="nav-list">
                <div 
                  className={`nav-item ${activeCategory === 'all' ? 'active' : ''}`} 
                  onClick={() => filterService('all')}
                >
                  <i className="fa-solid fa-list"></i>
                  <span>All Services</span>
                </div>
                <div 
                  className={`nav-item ${activeCategory === 'diagnostic' ? 'active' : ''}`} 
                  onClick={() => filterService('diagnostic')}
                >
                  <i className="fa-solid fa-vials"></i>
                  <span>Diagnostic Tests</span>
                </div>
                <div 
                  className={`nav-item ${activeCategory === 'imaging' ? 'active' : ''}`} 
                  onClick={() => filterService('imaging')}
                >
                  <i className="fa-solid fa-xray"></i>
                  <span>Imaging & Scans</span>
                </div>
                <div 
                  className={`nav-item ${activeCategory === 'healthcheck' ? 'active' : ''}`} 
                  onClick={() => filterService('healthcheck')}
                >
                  <i className="fa-solid fa-heart-pulse"></i>
                  <span>Health Packages</span>
                </div>
              </div>

              <div className="quick-actions">
                <strong>Quick Actions</strong>
                <button className="action-btn primary" onClick={openBooking}>
                  <i className="fa-solid fa-calendar-plus"></i>
                  <span>Book Service</span>
                </button>
              </div>
            </div>
          </aside>

          <main className="main-content">
            <div className="content-card">
              <div className="card-header">
                <div className="search-section">
                  <div className="search-box">
                    <i className="fa-solid fa-search"></i>
                    <input 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search tests, services, or descriptions..." 
                    />
                  </div>
                </div>
                <div className="action-buttons">
                  <button className="btn btn-primary" onClick={openBooking}>
                    <i className="fa-solid fa-plus"></i>
                    Book Service
                  </button>
                </div>
              </div>

              <div className="services-container">
                {filteredServices.length === 0 ? (
                  <div className="empty-state">
                    <i className="fa-solid fa-search"></i>
                    <p>No services found matching your criteria.</p>
                  </div>
                ) : (
                  <div className="services-grid">
                    {filteredServices.map(service => (
                      <div key={service.id} className="service-card">
                        <div className="service-header">
                          <div className="service-type-badge">
                            {typeLabel(service.type)}
                          </div>
                          <div className="service-category">
                            {categoryLabel(service.category)}
                          </div>
                        </div>
                        <div className="service-content">
                          <h3 className="service-name">{service.name}</h3>
                          {service.description && (
                            <p className="service-description">{service.description}</p>
                          )}
                        </div>
                        <div className="service-actions">
                          <button 
                            className="btn btn-primary" 
                            onClick={() => bookService(service.id)}
                          >
                            <i className="fa-solid fa-calendar-days"></i>
                            Book Now
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {showBookingModal && (
              <div className="modal-overlay">
                <div className="modal-card">
                  <div className="modal-header">
                    <h3>Book a Test or Service</h3>
                    <button className="modal-close" onClick={closeBooking}>
                      <i className="fa-solid fa-times"></i>
                    </button>
                  </div>
                  <div className="modal-body">
                    <div className="form-group">
                      <label>Service Name *</label>
                      <input 
                        value={bookingForm.serviceName}
                        onChange={(e) => handleBookingFormChange('serviceName', e.target.value)}
                        placeholder="Enter test or service name" 
                      />
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label>Preferred Date</label>
                        <input 
                          type="date" 
                          value={bookingForm.preferredDate}
                          onChange={(e) => handleBookingFormChange('preferredDate', e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <label>Preferred Time</label>
                        <input 
                          type="time" 
                          value={bookingForm.preferredTime}
                          onChange={(e) => handleBookingFormChange('preferredTime', e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>Service Category</label>
                      <select 
                        value={bookingForm.serviceCategory}
                        onChange={(e) => handleBookingFormChange('serviceCategory', e.target.value)}
                      >
                        <option value="diagnostic">Diagnostic Tests</option>
                        <option value="imaging">Imaging & Scans</option>
                        <option value="healthcheck">Health Packages</option>
                      </select>
                    </div>
                  </div>
                  <div className="modal-actions">
                    <button className="btn btn-primary" onClick={handleBooking}>
                      Confirm Booking
                    </button>
                    <button className="btn btn-outline" onClick={closeBooking}>
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Test;