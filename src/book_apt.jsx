import React, { useState, useEffect } from 'react';
import './book_apt.css';

const BookAppointment = () => {
  const [doctors, setDoctors] = useState([
    {
      id: "d1",
      name: "Dr. Anoop Misra",
      specialty: "Endocrinology / Diabetology",
      hospital: "Arogya Multispeciality, Delhi",
      experience: 40,
      fees: 2800,
      rating: 4.8,
      reviews: 1240,
      photo: "https://cdn-icons-png.flaticon.com/512/2922/2922510.png",
      nextAvailable: ["2025-10-24 09:30", "2025-10-24 11:00", "2025-10-25 14:00"],
      languages: ["English", "Hindi"],
      qualifications: ["MD, DM (Endocrinology)", "MBBS"]
    },
    {
      id: "d2",
      name: "Dr. Ajay Kaul",
      specialty: "Cardiac Sciences",
      hospital: "Arogya Heart Institute, Gurgaon",
      experience: 38,
      fees: 1600,
      rating: 4.7,
      reviews: 980,
      photo: "https://cdn-icons-png.flaticon.com/512/2922/2922512.png",
      nextAvailable: ["2025-10-23 16:00", "2025-10-24 10:00"],
      languages: ["English", "Hindi", "Punjabi"],
      qualifications: ["MBBS, MS", "MCh (Cardiac Surgery)"]
    },
    {
      id: "d3",
      name: "Dr. Neha Sharma",
      specialty: "Neurology",
      hospital: "Arogya Neuro Centre, Mumbai",
      experience: 22,
      fees: 2000,
      rating: 4.6,
      reviews: 520,
      photo: "https://cdn-icons-png.flaticon.com/512/2922/2922520.png",
      nextAvailable: ["2025-10-26 09:00", "2025-10-26 13:30", "2025-10-27 16:00"],
      languages: ["English", "Hindi", "Marathi"],
      qualifications: ["DM (Neurology)", "MD", "MBBS"]
    },
    {
      id: "d4",
      name: "Dr. Rakesh Kumar",
      specialty: "Orthopedics",
      hospital: "Arogya Orthopedic, Bangalore",
      experience: 28,
      fees: 1800,
      rating: 4.5,
      reviews: 410,
      photo: "https://cdn-icons-png.flaticon.com/512/2922/2922525.png",
      nextAvailable: ["2025-10-24 09:30", "2025-10-24 15:00"],
      languages: ["English", "Hindi", "Kannada"],
      qualifications: ["MS (Orthopedics)", "MBBS"]
    },
    {
      id: "d5",
      name: "Dr. Meera Joshi",
      specialty: "Pediatrics",
      hospital: "Arogya Children's, Chennai",
      experience: 15,
      fees: 900,
      rating: 4.9,
      reviews: 760,
      photo: "https://cdn-icons-png.flaticon.com/512/2922/2922518.png",
      nextAvailable: ["2025-10-23 10:00", "2025-10-23 10:30", "2025-10-24 09:00"],
      languages: ["English", "Hindi", "Tamil"],
      qualifications: ["MD (Pediatrics)", "MBBS"]
    }
  ]);

  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('All');
  const [specialtyFilter, setSpecialtyFilter] = useState('All');
  const [sortBy, setSortBy] = useState('best');
  
  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState(''); // 'profile', 'booking', 'video'
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  
  // Form state
  const [patientInfo, setPatientInfo] = useState({
    name: '',
    phone: '',
    email: '',
    age: '',
    gender: '',
    symptoms: ''
  });
  const [selectedSlot, setSelectedSlot] = useState('');

  // Format currency
  const formatCurrency = (v) => '₹' + v.toLocaleString('en-IN');

  // Friendly date format
  const friendlyDate = (dt) => {
    if (!dt) return '—';
    const date = new Date(dt.replace(' ', 'T'));
    const opts = { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return date.toLocaleString('en-IN', opts);
  };

  // Apply filters and sorting
  useEffect(() => {
    let result = [...doctors];

    // Location filter
    if (locationFilter !== 'All') {
      result = result.filter(d => 
        d.hospital.toLowerCase().includes(locationFilter.toLowerCase())
      );
    }

    // Specialty filter
    if (specialtyFilter !== 'All') {
      result = result.filter(d => 
        d.specialty.toLowerCase().includes(specialtyFilter.toLowerCase())
      );
    }

    // Search filter
    if (searchTerm) {
      result = result.filter(d => 
        [d.name, d.specialty, d.hospital].join(' ').toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sorting
    switch (sortBy) {
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'experience':
        result.sort((a, b) => b.experience - a.experience);
        break;
      case 'fees':
        result.sort((a, b) => a.fees - b.fees);
        break;
      default:
        // Best match - keep original order
        break;
    }

    setFilteredDoctors(result);
  }, [searchTerm, locationFilter, specialtyFilter, sortBy, doctors]);

  // Modal functions
  const openModal = (type, doctor = null) => {
    setModalType(type);
    setSelectedDoctor(doctor);
    setModalOpen(true);
    // Reset form when opening modal
    if (type === 'booking') {
      setPatientInfo({
        name: '',
        phone: '',
        email: '',
        age: '',
        gender: '',
        symptoms: ''
      });
      setSelectedSlot('');
    }
  };

  const closeModal = () => {
    setModalOpen(false);
    setModalType('');
    setSelectedDoctor(null);
  };

  // Handle form input changes
  const handleInputChange = (field, value) => {
    setPatientInfo(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Handle slot selection
  const handleSlotSelect = (slot) => {
    setSelectedSlot(slot);
  };

  // Confirm booking
  const confirmBooking = () => {
    if (!patientInfo.name.trim() || !patientInfo.phone.trim() || !selectedSlot) {
      alert('Please fill all required fields and select a time slot.');
      return;
    }
    
    // Show success message
    alert(`✅ Appointment confirmed!\n\nDr. ${selectedDoctor.name}\n${friendlyDate(selectedSlot)}\nPatient: ${patientInfo.name}\n\nConfirmation details sent to ${patientInfo.email || patientInfo.phone}`);
    
    // Close modal and reset
    closeModal();
  };

  const confirmVideoConsult = () => {
    alert(`✅ Video consultation booked!\n\nDr. ${selectedDoctor.name}\n\nWe'll contact you to schedule the session.`);
    closeModal();
  };

  // Reset filters
  const resetFilters = () => {
    setSearchTerm('');
    setLocationFilter('All');
    setSpecialtyFilter('All');
    setSortBy('best');
  };

  const locations = ["All", "Delhi", "Mumbai", "Bangalore", "Chennai", "Gurgaon"];
  const specialties = ["All", "Cardiology", "Neurology", "Orthopedics", "Endocrinology", "Pediatrics", "Diabetology"];

  // Render modal content based on type
  const renderModalContent = () => {
    if (!selectedDoctor) return null;

    switch (modalType) {
      case 'profile':
        return (
          <div className="modal-content">
            <div className="doctor-profile-header">
              <img src={selectedDoctor.photo} alt={selectedDoctor.name} className="profile-photo" />
              <div className="profile-info">
                <h2>{selectedDoctor.name}</h2>
                <p className="specialty">{selectedDoctor.specialty}</p>
                <p className="hospital">{selectedDoctor.hospital}</p>
                <div className="rating-badge">
                  <span className="rating-star">⭐ {selectedDoctor.rating}</span>
                  <span className="reviews">({selectedDoctor.reviews} reviews)</span>
                </div>
              </div>
            </div>

            <div className="profile-details">
              <div className="detail-section">
                <h4>About</h4>
                <p>Senior {selectedDoctor.specialty.split('/')[0].trim()} specialist with {selectedDoctor.experience} years of extensive clinical and research experience. Has successfully treated 10,000+ patients across leading hospitals.</p>
              </div>

              <div className="detail-section">
                <h4>Qualifications</h4>
                <div className="qualifications">
                  {selectedDoctor.qualifications.map((qual, index) => (
                    <span key={index} className="qual-badge">{qual}</span>
                  ))}
                </div>
              </div>

              <div className="detail-section">
                <h4>Languages Spoken</h4>
                <div className="languages">
                  {selectedDoctor.languages.map((lang, index) => (
                    <span key={index} className="lang-badge">{lang}</span>
                  ))}
                </div>
              </div>

              <div className="detail-section">
                <h4>Available Slots</h4>
                <div className="slots-grid">
                  {selectedDoctor.nextAvailable.map((slot, index) => (
                    <div 
                      key={index} 
                      className={`slot-card ${selectedSlot === slot ? 'selected' : ''}`}
                      onClick={() => handleSlotSelect(slot)}
                    >
                      <div className="slot-date">{friendlyDate(slot)}</div>
                      <div className="slot-type">In-clinic</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="modal-actions">
              <button className="btn btn-primary" onClick={() => openModal('booking', selectedDoctor)}>
                <i className="fas fa-calendar-check"></i>
                Book Appointment - {formatCurrency(selectedDoctor.fees)}
              </button>
              <button className="btn btn-outline" onClick={() => openModal('video', selectedDoctor)}>
                <i className="fas fa-video"></i>
                Video Consult
              </button>
            </div>
          </div>
        );

      case 'booking':
        return (
          <div className="modal-content">
            <h2>Book Appointment</h2>
            <div className="booking-doctor-info">
              <img src={selectedDoctor.photo} alt={selectedDoctor.name} className="booking-photo" />
              <div>
                <h3>{selectedDoctor.name}</h3>
                <p>{selectedDoctor.specialty}</p>
                <p className="hospital">{selectedDoctor.hospital}</p>
              </div>
            </div>

            <div className="booking-form">
              <div className="form-group">
                <label>Select Time Slot *</label>
                <div className="slots-grid">
                  {selectedDoctor.nextAvailable.map((slot, index) => (
                    <div 
                      key={index} 
                      className={`slot-card ${selectedSlot === slot ? 'selected' : ''}`}
                      onClick={() => handleSlotSelect(slot)}
                    >
                      <div className="slot-date">{friendlyDate(slot)}</div>
                      <div className="slot-type">In-clinic</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label>Patient Information *</label>
                <input 
                  type="text"
                  placeholder="Full Name"
                  value={patientInfo.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="form-input"
                />
                <input 
                  type="tel"
                  placeholder="Phone Number"
                  value={patientInfo.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="form-input"
                />
                <input 
                  type="email"
                  placeholder="Email Address"
                  value={patientInfo.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="form-input"
                />
                <div className="form-row">
                  <input 
                    type="number"
                    placeholder="Age"
                    value={patientInfo.age}
                    onChange={(e) => handleInputChange('age', e.target.value)}
                    className="form-input"
                  />
                  <select 
                    value={patientInfo.gender}
                    onChange={(e) => handleInputChange('gender', e.target.value)}
                    className="form-input"
                  >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <textarea 
                  placeholder="Symptoms or reason for visit (optional)"
                  value={patientInfo.symptoms}
                  onChange={(e) => handleInputChange('symptoms', e.target.value)}
                  className="form-input"
                  rows="3"
                />
              </div>
            </div>

            <div className="booking-summary">
              <div className="summary-item">
                <span>Consultation Fee:</span>
                <span>{formatCurrency(selectedDoctor.fees)}</span>
              </div>
              <div className="summary-total">
                <span>Total Amount:</span>
                <span>{formatCurrency(selectedDoctor.fees)}</span>
              </div>
            </div>

            <div className="modal-actions">
              <button className="btn btn-primary" onClick={confirmBooking}>
                Confirm & Pay {formatCurrency(selectedDoctor.fees)}
              </button>
              <button className="btn btn-outline" onClick={closeModal}>
                Cancel
              </button>
            </div>
          </div>
        );

      case 'video':
        return (
          <div className="modal-content">
            <h2>Video Consultation</h2>
            <div className="booking-doctor-info">
              <img src={selectedDoctor.photo} alt={selectedDoctor.name} className="booking-photo" />
              <div>
                <h3>{selectedDoctor.name}</h3>
                <p>{selectedDoctor.specialty}</p>
                <p className="hospital">{selectedDoctor.hospital}</p>
              </div>
            </div>

            <div className="video-info">
              <div className="info-card">
                <i className="fas fa-video"></i>
                <div>
                  <h4>Secure Video Call</h4>
                  <p>Connect with your doctor via our secure platform</p>
                </div>
              </div>
              <div className="info-card">
                <i className="fas fa-clock"></i>
                <div>
                  <h4>30 Minute Session</h4>
                  <p>Comprehensive consultation from your home</p>
                </div>
              </div>
            </div>

            <div className="modal-actions">
              <button className="btn btn-primary" onClick={confirmVideoConsult}>
                Book Video Consult - {formatCurrency(selectedDoctor.fees + 200)}
              </button>
              <button className="btn btn-outline" onClick={closeModal}>
                Cancel
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="book-appointment-page">
      {/* Header */}
      <header className="book-appointment-header">
        <div className="header-content">
          <div className="header-text">
            <h1>Find Your Doctor</h1>
            <p className="header-subtitle">Book appointments with experienced healthcare specialists - in-clinic or video consultation</p>
          </div>
          <div className="header-actions">
            <div className="emergency-badge">
              <i className="fas fa-ambulance"></i>
              24/7 Emergency
            </div>
            <button className="btn btn-ghost" onClick={() => window.location.href = '/contact_us'}>
              <i className="fas fa-phone"></i>
              Call Reception
            </button>
          </div>
        </div>
      </header>

      {/* Filters Section */}
      <section className="filters-section">
        <div className="filters-container">
          <div className="search-box">
            <i className="fas fa-search search-icon"></i>
            <input 
              type="text"
              placeholder="Search doctors, specialties, or locations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filter-group">
            <select 
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="filter-select"
            >
              {locations.map(location => (
                <option key={location} value={location}>{location}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <select 
              value={specialtyFilter}
              onChange={(e) => setSpecialtyFilter(e.target.value)}
              className="filter-select"
            >
              {specialties.map(specialty => (
                <option key={specialty} value={specialty}>{specialty}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="filter-select"
            >
              <option value="best">Best Match</option>
              <option value="rating">Highest Rated</option>
              <option value="experience">Most Experienced</option>
              <option value="fees">Lowest Fees</option>
            </select>
          </div>

          <button className="btn btn-outline reset-btn" onClick={resetFilters}>
            <i className="fas fa-refresh"></i>
            Reset
          </button>
        </div>
      </section>

      {/* Results Section */}
      <section className="doctors-section">
        <div className="section-header">
          <h2>Available Doctors</h2>
          <span className="results-count">{filteredDoctors.length} doctors found</span>
        </div>

        {filteredDoctors.length === 0 ? (
          <div className="empty-state">
            <i className="fas fa-user-md empty-icon"></i>
            <h3>No Doctors Found</h3>
            <p>Try adjusting your search criteria or filters</p>
            <button className="btn btn-primary" onClick={resetFilters}>
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="doctors-grid">
            {filteredDoctors.map(doctor => (
              <div key={doctor.id} className="doctor-card">
                <div className="card-header">
                  <img src={doctor.photo} alt={doctor.name} className="doctor-photo" />
                  <div className="doctor-basic-info">
                    <h3 className="doctor-name">{doctor.name}</h3>
                    <p className="doctor-specialty">{doctor.specialty}</p>
                    <div className="rating">
                      <span className="rating-stars">⭐ {doctor.rating}</span>
                      <span className="reviews">({doctor.reviews} reviews)</span>
                    </div>
                  </div>
                </div>

                <div className="card-body">
                  <div className="doctor-details">
                    <div className="detail-item">
                      <i className="fas fa-hospital"></i>
                      <span>{doctor.hospital}</span>
                    </div>
                    <div className="detail-item">
                      <i className="fas fa-briefcase"></i>
                      <span>{doctor.experience} years experience</span>
                    </div>
                    <div className="detail-item">
                      <i className="fas fa-clock"></i>
                      <span>Next: {friendlyDate(doctor.nextAvailable[0])}</span>
                    </div>
                  </div>

                  <div className="fees-section">
                    <span className="fees-amount">{formatCurrency(doctor.fees)}</span>
                    <span className="fees-label">Consultation Fee</span>
                  </div>
                </div>

                <div className="card-footer">
                  <button 
                    className="btn btn-outline"
                    onClick={() => openModal('profile', doctor)}
                  >
                    <i className="fas fa-eye"></i>
                    View Profile
                  </button>
                  <button 
                    className="btn btn-primary"
                    onClick={() => openModal('booking', doctor)}
                  >
                    <i className="fas fa-calendar-check"></i>
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Modal */}
      {modalOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              <i className="fas fa-times"></i>
            </button>
            {renderModalContent()}
          </div>
        </div>
      )}
    </div>
  );
};

export default BookAppointment;