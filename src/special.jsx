import React, { useState, useEffect } from 'react';
import './special.css';

const Special = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [filteredItems, setFilteredItems] = useState([]);
  const [showResults, setShowResults] = useState(false);

  // Data: reusable across site
  const specialties = {
    "Bangalore": ["Cardiology", "Neurology", "Orthopedics", "Dermatology", "Pediatrics"],
    "Delhi NCR": ["Cardiology", "Pediatrics", "ENT", "Oncology", "Endocrinology"],
    "Mumbai": ["Neurology", "Gastroenterology", "Urology", "Nephrology", "Cardiology"],
    "Jaipur": ["Orthopedics", "Gynecology", "Pediatrics", "Dermatology"],
    "Kolkata": ["Cardiology", "Endocrinology", "Psychiatry", "General Surgery"]
  };

  const allLocations = ["All", "Bangalore", "Delhi NCR", "Mumbai", "Jaipur", "Kolkata"];

  // Create items from specialties map
  const allItems = Object.keys(specialties).flatMap(location => 
    specialties[location].map(specialty => {
      const key = specialty.toLowerCase();
      let icon = 'fa-solid fa-hospital';
      if (key.includes('cardio')) icon = 'fa-solid fa-heart-pulse';
      else if (key.includes('neuro')) icon = 'fa-solid fa-brain';
      else if (key.includes('ortho')) icon = 'fa-solid fa-bone';
      else if (key.includes('derm')) icon = 'fa-solid fa-hand-holding-droplet';
      else if (key.includes('pedia')) icon = 'fa-solid fa-child';
      else if (key.includes('ent')) icon = 'fa-solid fa-ear-listen';
      else if (key.includes('onco')) icon = 'fa-solid fa-ribbon';
      else if (key.includes('gastro')) icon = 'fa-solid fa-stomach';
      else if (key.includes('uro')) icon = 'fa-solid fa-droplet';
      else if (key.includes('nephro')) icon = 'fa-solid fa-kidneys';
      else if (key.includes('gynec')) icon = 'fa-solid fa-female';
      else if (key.includes('endocrin')) icon = 'fa-solid fa-gland';
      else if (key.includes('psych')) icon = 'fa-solid fa-brain';
      else if (key.includes('surgery')) icon = 'fa-solid fa-scalpel';
      
      return { name: specialty, location, icon };
    })
  );

  // Search functionality
  const searchSpecialty = () => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      setFilteredItems(allItems);
      setShowResults(true);
      return;
    }

    const matched = allItems.filter(i => 
      i.name.toLowerCase().includes(q) || i.location.toLowerCase().includes(q)
    );
    
    setFilteredItems(matched);
    setShowResults(true);
  };

  // Filter by location
  const filterResults = (location) => {
    setActiveFilter(location);
    
    if (location === 'All') {
      setFilteredItems(allItems);
      setShowResults(true);
      return;
    }

    const items = allItems.filter(i => i.location === location);
    setFilteredItems(items);
    setShowResults(true);
  };

  // Handle Enter key in search
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      searchSpecialty();
    }
  };

  return (
    <div className="special-page">
      {/* Header */}
      <header className="special-header" role="banner">
        <div className="special-brand-wrapper">
          <a href="/" className="special-logo" aria-label="Arogya home">
            <div className="special-logo-icon">🏥</div>
          </a>
          <div className="special-brand-info">
            <div className="special-brand-name">Arogya Hospital</div>
            <div className="special-brand-subtitle">Specialities & Services</div>
          </div>
        </div>

        <nav className="special-nav" role="navigation" aria-label="Main">
          <a href="/special" className="special-nav-link active">Specialities</a>
          <a href="/book_apt" className="special-nav-link">Doctors</a>
          <a href="/checkups" className="special-nav-link">Checkups</a>
          <a href="/contact_us" className="special-nav-link">Contact</a>
        </nav>

        <button className="special-hamburger" aria-controls="mobileMenu" aria-expanded="false">
          <i className="fa-solid fa-bars"></i>
        </button>
      </header>

      <main>
        <section className="special-hero" aria-labelledby="pageTitle">
          <div className="special-title">
            <h1 id="pageTitle">Specialities at Arogya</h1>
            <p className="special-hero-description">Find specialties, conditions and expert care across our locations.</p>

            <div className="special-search-wrap">
              <div className="special-search" role="search">
                <i className="fa-solid fa-search special-search-icon" aria-hidden="true"></i>
                <input 
                  id="searchInput"
                  type="text" 
                  placeholder="Search specialty or condition (eg. cardiology, diabetes)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="special-search-input"
                />
              </div>
              <button className="special-search-btn" onClick={searchSpecialty}>
                Search
              </button>
            </div>

            <div className="special-filters">
              {allLocations.map(location => (
                <button
                  key={location}
                  className={`special-chip ${activeFilter === location ? 'active' : ''}`}
                  onClick={() => filterResults(location)}
                >
                  {location}
                </button>
              ))}
            </div>
          </div>

          <div className="special-hero-image-container">
            <img 
              src="/doctorAnimated.png" 
              alt="Medical professionals" 
              className="special-hero-img"
            />
          </div>
        </section>

        <section id="results" className="special-results-section">
          {!showResults ? (
            <div className="special-results-empty">
              <div className="special-empty-icon">
                <i className="fa-solid fa-stethoscope"></i>
              </div>
              <p>Use the search or choose a location to view specialties.</p>
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="special-results-empty">
              <div className="special-empty-icon">
                <i className="fa-solid fa-search"></i>
              </div>
              <p>
                No results for "<strong>{searchQuery}</strong>". Try another term or select a location.
              </p>
            </div>
          ) : (
            <div className="special-grid">
              {filteredItems.map((item, index) => (
                <div key={`${item.name}-${item.location}-${index}`} className="special-spec-card">
                  <div className="special-spec-icon">
                    <i className={item.icon}></i>
                  </div>
                  <div className="special-spec-body">
                    <h3>{item.name}</h3>
                    <p className="special-location">{item.location}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="special-footer" role="contentinfo">
        <div className="special-footer-cols">
          <div className="special-footer-col">
            <h4>About</h4>
            <p>
              Providing world-class healthcare with expert doctors and patient-first approach.
            </p>
          </div>

          <div className="special-footer-col">
            <h4>Quick Links</h4>
            <p>
              <a href="/book_apt">Book Appointment</a>
              <br />
              <a href="/contact_us">Contact Us</a>
            </p>
          </div>

          <div className="special-footer-col">
            <h4>Contact</h4>
            <p>
              <span className="special-contact-item">📍 Arogya Hospital, Delhi</span>
              <br />
              <span className="special-contact-item">📞 +91 91234 45678</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Special;