import React, { useState, useRef, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
// import { initializeMockData } from './services/api';  
import BookAppointment from './book_apt';
import Records from './records';
import Special from './special';
import Checkup from './checkup';
import Test from './test';  
import ContactUs from './contact_us';
import Ambulance from './ambulance';
import Login from './login';

// Your existing home page component
function HomePage() {
  const [sidebarActive, setSidebarActive] = useState(false);
  const [hamburgerActive, setHamburgerActive] = useState(false);
  const [quickMenuActive, setQuickMenuActive] = useState(false);
  const quickMenuRef = useRef(null);
  const ambulanceBtnRef = useRef(null);

  const toggleSidebar = () => {
    setSidebarActive(!sidebarActive);
  };

  const toggleHamburgerMenu = () => {
    setHamburgerActive(!hamburgerActive);
    setQuickMenuActive(false);
  };

  const toggleQuickMenu = () => {
    setQuickMenuActive(!quickMenuActive);
    setHamburgerActive(false);
  };

  const requestAmbulance = () => {
    window.location.href = '/ambulance';
  };

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (quickMenuRef.current && !quickMenuRef.current.contains(event.target) && 
          ambulanceBtnRef.current && !ambulanceBtnRef.current.contains(event.target)) {
        setQuickMenuActive(false);
      }
      
      const hamburgerContent = document.getElementById('hamburgerContent');
      const threeLinesBtn = document.getElementById('threeLinesBtn');
      if (hamburgerContent && !hamburgerContent.contains(event.target) && 
          threeLinesBtn && !threeLinesBtn.contains(event.target)) {
        setHamburgerActive(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  return (
    <div>
      {/* Header */}
      <header className="header">
        <div className="logo">
          <a href="/">
            <img src="/logo.jpg" alt="Hospital Logo" />
          </a>
        </div>
        
        <div className="nav-links" id="navLinks">
          <a href="/special">Specialities</a>
          <a href="/book_apt">Doctors</a>
          <a href="/checkup">Checkups</a>
          <a href="/contact_us">Contact Us</a>
        </div>
        
        <div className="location" id="locationSelect">
          <select>
            <option>--Select State--</option>
            <option>Delhi</option>
            <option>Mumbai</option>
            <option>Bangalore</option>
            <option>Kolkata</option>
            <option>Chennai</option>
            <option>Hyderabad</option>
            <option>Pune</option>
            <option>Ahmedabad</option>
            <option>Jaipur</option>
            <option>Lucknow</option>
            <option>Other</option>
          </select>
        </div>
        
        <div className="icons">
          <button 
            ref={ambulanceBtnRef}
            id="ambulanceBtn" 
            className="ambulance-btn" 
            title="Request Ambulance"
            aria-haspopup="true" 
            aria-expanded={quickMenuActive}
            onClick={toggleQuickMenu}
          >
            🚑
          </button>

          {/* Quick Menu */}
          <div 
            ref={quickMenuRef}
            id="quickMenu" 
            role="menu" 
            aria-hidden={!quickMenuActive}
            style={{ display: quickMenuActive ? 'block' : 'none' }}
          >
            <a href="/ambulance" role="menuitem">
              <i className="fa-solid fa-ambulance" style={{marginRight: '8px'}}></i> Request Ambulance
            </a>
            <a href="/book_apt" role="menuitem">
              <i className="fa-solid fa-calendar-check" style={{marginRight: '8px'}}></i> Book Appointment
            </a>
            <a href="/contact_us" role="menuitem">
              <i className="fa-solid fa-phone" style={{marginRight: '8px'}}></i> Contact Us
            </a>
            <a href="/login" role="menuitem">
              <i className="fa-solid fa-right-to-bracket" style={{marginRight: '8px'}}></i> Sign In
            </a>
            <a href="/login" role="menuitem">
              <i className="fa-solid fa-user-plus" style={{marginRight: '8px'}}></i> Sign Up
            </a>
          </div>

          {/* Hamburger Menu */}
          <div className="hamburger-menu">
            <button 
              id="threeLinesBtn" 
              className="hamburger" 
              aria-haspopup="true" 
              aria-expanded={hamburgerActive}
              onClick={toggleHamburgerMenu}
            >
              ☰
            </button>
            <div 
              className={`hamburger-content ${hamburgerActive ? 'active' : ''}`}
              id="hamburgerContent" 
              role="menu" 
              aria-hidden={!hamburgerActive}
            >
              <a href="/special">
                <i className="fa-solid fa-heart" style={{width: '18px', textAlign: 'center'}}></i> Specialities
              </a>
              <a href="/book_apt">
                <i className="fa-solid fa-user-doctor" style={{width: '18px', textAlign: 'center'}}></i> Doctors
              </a>
              <a href="/checkup">
                <i className="fa-solid fa-stethoscope" style={{width: '18px', textAlign: 'center'}}></i> Checkups
              </a>
              <a href="/ambulance">
                <i className="fa-solid fa-ambulance" style={{width: '18px', textAlign: 'center'}}></i> Request Ambulance
              </a>
              <a href="/contact_us">
                <i className="fa-solid fa-phone" style={{width: '18px', textAlign: 'center'}}></i> Contact Us
              </a>
              <a href="/login">
                <i className="fa-solid fa-right-to-bracket" style={{width: '18px', textAlign: 'center'}}></i> Sign In
              </a>
              <a href="/login">
                <i className="fa-solid fa-user-plus" style={{width: '18px', textAlign: 'center'}}></i> Sign Up
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <img src="/doctorAnimated.png" alt="Healthcare" />
        <div className="hero-content">
          <div className="tagline">Your Health, Our Priority</div>
          <div className="search">
            <input type="text" placeholder="Search for Doctors, Specialities and Hospitals" />
            <button><i className="fa fa-search"></i></button>
          </div>
        </div>
      </section>

      {/* Content Cards */}
      <section className="content">
        <a href="/book_apt" className="card">
          <i className="fa-solid fa-calendar-check fa-2x" style={{color: '#00796b', marginBottom: '10px'}}></i>
          <h3>Book Appointment</h3>
          <p>With country's leading experts</p>
        </a>
        <a href="/records" className="card">
          <i className="fa-solid fa-file-medical fa-2x" style={{color: '#1976d2', marginBottom: '10px'}}></i>
          <h3>View Records</h3>
          <p>Access your health records anytime</p>
        </a>
        <a href="/special" className="card">
          <i className="fa-solid fa-heart-pulse fa-2x" style={{color: '#9c27b0', marginBottom: '10px'}}></i>
          <h3>Specialities</h3>
          <p>Our expertise in healthcare</p>
        </a>
        <a href="/book_apt" className="card">
          <i className="fa-solid fa-user-doctor fa-2x" style={{color: '#f57c00', marginBottom: '10px'}}></i>
          <h3>Doctors</h3>
          <p>Top experts for your health</p>
        </a>
        <a href="/checkup" className="card">
          <i className="fa-solid fa-stethoscope fa-2x" style={{color: '#2e7d32', marginBottom: '10px'}}></i>
          <h3>Health Checkups</h3>
          <p>Preventive health check plans</p>
        </a>
        <a href="/test" className="card">
          <i className="fa-solid fa-vials fa-2x" style={{color: '#0288d1', marginBottom: '10px'}}></i>
          <h3>Tests & Services</h3>
          <p>All diagnostics under one roof</p>
        </a>
      </section>

      {/* Latest Updates Banner */}
      <div className="banners-heading">
        <h2>Latest Updates & Healthy Habits</h2>
        <p>Stay informed with medical news, lifestyle tips, and patient care updates</p>
      </div>
      <div className="banners-scroll">
        <a href="/heart-tips" className="banner-card">
          <img src="/heart.png" alt="Heart Health" />
          <h3>Habits for a Healthy Heart</h3>
          <p>Simple lifestyle changes to improve your heart health.</p>
        </a>
        <a href="/nutrition" className="banner-card">
          <img src="/immune.png" alt="Nutrition" />
          <h3>Nutrition for Immunity</h3>
          <p>Boost your immunity with the right food and supplements.</p>
        </a>
        <a href="/patient-stories" className="banner-card">
          <img src="/patient.png" alt="Patient Story" />
          <h3>Patient Success Stories</h3>
          <p>Read how our expert doctors are transforming lives every day.</p>
        </a>
        <a href="/yoga-tips" className="banner-card">
          <img src="/yoga.png" alt="Yoga" />
          <h3>Yoga for Wellness</h3>
          <p>Simple yoga routines to improve flexibility and mental health.</p>
        </a>
        <a href="/mental-health" className="banner-card">
          <img src="/mental.png" alt="Mental Health" />
          <h3>Mental Health Tips</h3>
          <p>Learn ways to manage stress and maintain a healthy mind.</p>
        </a>
        <a href="/sleep-tips" className="banner-card">
          <img src="/sleep.png" alt="Sleep Tips" />
          <h3>Sleep & Rest Tips</h3>
          <p>Improve your sleep quality and recharge your body naturally.</p>
        </a>
      </div>

      {/* Breakthrough Cases */}
      <div className="banners-heading">
        <h2>Breakthrough & Extreme Cases</h2>
        <p>Explore some of the most critical and challenging cases successfully treated at our hospital</p>
      </div>
      <div className="banners-scroll">
        <a href="/case1" className="banner-card">
          <img src="/ht.png" alt="Case 1" />
          <h3>Heart Transplant Success</h3>
          <p>Successfully performed a complex heart transplant saving a life.</p>
        </a>
        <a href="/case2" className="banner-card">
          <img src="/cancer.png" alt="Case 2" />
          <h3>Rare Cancer Treatment</h3>
          <p>Advanced treatment for a rare form of cancer with full recovery.</p>
        </a>
        <a href="/case3" className="banner-card">
          <img src="/preg.png" alt="Case 3" />
          <h3>High-Risk Pregnancy</h3>
          <p>Managed a high-risk pregnancy successfully with both mother and child healthy.</p>
        </a>
        <a href="/case4" className="banner-card">
          <img src="/trauma.png" alt="Case 4" />
          <h3>Critical Trauma Recovery</h3>
          <p>Life-saving treatment for severe trauma patient with full recovery.</p>
        </a>
        <a href="/case5" className="banner-card">
          <img src="/brain.png" alt="Case 5" />
          <h3>Neurological Surgery Success</h3>
          <p>Complex brain surgery with remarkable patient outcome.</p>
        </a>
      </div>

      {/* Bottom Navigation */}
      <nav className="navbar">
        <a href="/contact_us"><span className="icon">📞</span> Callback</a>
        <a href="/book_apt"><span className="icon">📅</span> Appointment</a>
        <a href="/checkup"><span className="icon">🩺</span> Checkup</a>
      </nav>

      {/* Sidebar */}
      <div id="sidebar" className={`sidebar ${sidebarActive ? 'active' : ''}`}>
        <span className="closebtn" onClick={toggleSidebar}>&times;</span>
        <a href="/about">🏥 About Us</a>
        <a href="/news">📰 News & Blogs</a>
        <a href="/insurance">💳 Insurance</a>
        <a href="/contact_us">📞 Contact</a>
        <a href="/settings">⚙️ Settings</a>
      </div>

      {/* Feedback Section */}
      <section id="feedback" style={{padding: '40px 20px', background: '#f4f7f9'}}>
        <h2 style={{textAlign: 'center', color: '#00796b', marginBottom: '20px'}}>Patients' Feedback</h2>
        <p style={{textAlign: 'center', color: '#555', maxWidth: '800px', margin: '0 auto 30px'}}>
          See what our patients have to say about their experiences at our hospital.
        </p>
        <div className="banners-scroll">
          <div className="banner-card" style={{background: '#f4f7f9', borderRadius: '12px', padding: '15px'}}>
            <img src="/rev (1).png" alt="" />
            <p>"Excellent care and support!"</p>
          </div>
          <div className="banner-card" style={{background: '#f4f7f9', borderRadius: '12px', padding: '15px'}}>
            <img src="/rev (2).png" alt="" />
            <p>"Doctors are very professional."</p>
          </div>
          <div className="banner-card" style={{background: '#f4f7f9', borderRadius: '12px', padding: '15px'}}>
            <img src="/rev (3).png" alt="" />
            <p>"Highly recommend this hospital."</p>
          </div>
          <div className="banner-card" style={{background: '#f4f7f9', borderRadius: '12px', padding: '15px'}}>
            <img src="/rev (4).png" alt="" />
            <p>"Doctors are very caring."</p>
          </div>
          <div className="banner-card" style={{background: '#f4f7f9', borderRadius: '12px', padding: '15px'}}>
            <img src="/rev (5).png" alt="" />
            <p>"Doctors are very dedicated."</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{background: '#004d40', color: 'white', padding: '40px 20px', marginTop: '40px', fontFamily: "'Segoe UI', sans-serif"}}>
        <div style={{maxWidth: '1200px', margin: 'auto', display: 'flex', flexWrap: 'wrap', gap: '40px', justifyContent: 'space-between'}}>
          <div style={{flex: 1, minWidth: '220px'}}>
            <h3 style={{marginBottom: '15px', color: '#ffca28'}}>About Us</h3>
            <p>Providing world-class healthcare with expert doctors, advanced facilities, and a patient-first approach. Your health is our priority.</p>
          </div>
          <div style={{flex: 1, minWidth: '180px'}}>
            <h3 style={{marginBottom: '15px', color: '#ffca28'}}>Quick Links</h3>
            <ul style={{listStyle: 'none', padding: 0, lineHeight: 2}}>
              <li><a href="/special" style={{color: 'white', textDecoration: 'none'}}>Specialities</a></li>
              <li><a href="/book_apt" style={{color: 'white', textDecoration: 'none'}}>Doctors</a></li>
              <li><a href="/checkup" style={{color: 'white', textDecoration: 'none'}}>Checkups</a></li>
              <li><a href="/contact_us" style={{color: 'white', textDecoration: 'none'}}>Contact Us</a></li>
            </ul>
          </div>
          <div style={{flex: 1, minWidth: '220px'}}>
            <h3 style={{marginBottom: '15px', color: '#ffca28'}}>Contact</h3>
            <p>📍 Arogya Hospital, Delhi, India</p>
            <p>📞 +91 91234 45678</p>
            <p>✉️ contact@arogyahospital.com</p>
          </div>
          <div style={{flex: 1, minWidth: '180px'}}>
            <h3 style={{marginBottom: '15px', color: '#ffca28'}}>Follow Us</h3>
            <div style={{display: 'flex', gap: '12px', fontSize: '20px'}}>
              <a href="#" style={{color: 'white'}}><i className="fab fa-facebook-f"></i></a>
              <a href="#" style={{color: 'white'}}><i className="fab fa-twitter"></i></a>
              <a href="#" style={{color: 'white'}}><i className="fab fa-instagram"></i></a>
              <a href="#" style={{color: 'white'}}><i className="fab fa-linkedin-in"></i></a>
            </div>
          </div>
        </div>
        <hr style={{margin: '30px 0', borderColor: 'rgba(255,255,255,0.3)'}} />
        <p style={{textAlign: 'center', fontSize: '14px', margin: 0}}>&copy; 2025 Arogya Hospital. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

// Main App component with routing
function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/book_apt" element={<BookAppointment />} />
          <Route path="/records" element={<Records />} />
          <Route path="/special" element={<Special />} />
          <Route path="/checkup" element={<Checkup />} />
          <Route path="/test" element={<Test />} />
          <Route path="/contact_us" element={<ContactUs />} />
          <Route path="/ambulance" element={<Ambulance />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;