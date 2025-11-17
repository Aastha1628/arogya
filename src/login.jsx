import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './login.css';

const Login = () => {
  const [activePanel, setActivePanel] = useState('login');
  const [loginForm, setLoginForm] = useState({
    email: '',
    password: ''
  });
  const [signupForm, setSignupForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [notices, setNotices] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const navigate = useNavigate();

  // Password strength calculator
  const scorePassword = (password) => {
    if (!password) return 0;
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[@$!%*?&]/.test(password)) score++;
    return Math.min(score, 4);
  };

  // Update password strength
  useEffect(() => {
    setPasswordStrength(scorePassword(signupForm.password));
  }, [signupForm.password]);

  const togglePasswordVisibility = (inputId) => {
    const input = document.getElementById(inputId);
    if (input) {
      input.type = input.type === 'password' ? 'text' : 'password';
    }
  };

  const clearErrors = () => {
    setErrors({});
    setNotices({});
  };

  const validateLoginInputs = (email, password) => {
    const newErrors = {};
    if (!email || email.length < 3) {
      newErrors.loginEmail = 'Enter a valid email or username.';
    }
    if (!password || password.length < 6) {
      newErrors.loginPassword = 'Password must be at least 6 characters.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateSignupInputs = (name, email, password, confirm) => {
    const newErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const pwPattern = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if (!name || name.length < 3) {
      newErrors.name = 'Full name must be at least 3 characters.';
    }
    if (!emailPattern.test(email)) {
      newErrors.signupEmail = 'Enter a valid email.';
    }
    if (!pwPattern.test(password)) {
      newErrors.signupPassword = 'Password must be 8+ chars, include uppercase, number & special char.';
    }
    if (password !== confirm) {
      newErrors.confirmPassword = 'Passwords do not match.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    clearErrors();
    
    if (!validateLoginInputs(loginForm.email, loginForm.password)) return;

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      if (loginForm.email.toLowerCase().includes('patient') || 
          loginForm.email.toLowerCase().includes('staff') || 
          loginForm.password.length > 5) {
        setNotices({ login: 'Signed in successfully. Redirecting...' });
        setTimeout(() => navigate('/'), 700);
      } else {
        setNotices({ login: 'Invalid credentials. Please try again.' });
      }
    }, 900);
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    clearErrors();

    if (!validateSignupInputs(
      signupForm.fullName,
      signupForm.email,
      signupForm.password,
      signupForm.confirmPassword
    )) return;

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setNotices({ signup: 'Account created. Confirmation email sent. Redirecting to dashboard...' });
      setTimeout(() => navigate('/'), 900);
    }, 900);
  };

  const handleResetPassword = (e) => {
    e.preventDefault();
    setNotices({ login: 'Password reset link sent to the registered email (demo).' });
  };

  const showHelp = () => {
    alert('For support, contact hospital IT at support@arogya.example or call +1-800-555-0199 (demo).');
  };

  const handleInputChange = (formType, field, value) => {
    if (formType === 'login') {
      setLoginForm(prev => ({ ...prev, [field]: value }));
    } else {
      setSignupForm(prev => ({ ...prev, [field]: value }));
    }
    clearErrors();
  };

  const getStrengthColor = () => {
    if (passwordStrength <= 1) return '#ff6b6b';
    if (passwordStrength === 2) return '#f6c343';
    if (passwordStrength === 3) return '#7ed957';
    return '#05a284';
  };

  return (
    <div className="login-page">
      <div className="center">
        <div className="card" role="region" aria-label="Arogya account forms">
          <aside className="hero" aria-hidden="false">
            <div className="logo-wrap">
              <div className="logo" aria-hidden="true">A</div>
              <div>
                <h1>Arogya Hospital</h1>
                <div style={{fontSize: '13px', color: 'var(--muted)'}}>Comprehensive care • Compassionate teams</div>
              </div>
            </div>
            <p className="lead">
              Secure portal for patients and staff to view appointments, reports and hospital services. 
              Keep your account protected — use a strong password.
            </p>
            <svg className="illustration" viewBox="0 0 400 260" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <rect x="8" y="36" width="384" height="180" rx="18" fill="url(#g)"/>
              <g opacity="0.95">
                <rect x="36" y="66" width="140" height="100" rx="10" fill="#fff"/>
                <rect x="190" y="66" width="140" height="100" rx="10" fill="#fff" />
                <circle cx="106" cy="146" r="6" fill="#26a69a"/>
                <path d="M220 90h70" stroke="#e0f2f1" strokeWidth="8" strokeLinecap="round"/>
                <path d="M220 112h50" stroke="#e0f2f1" strokeWidth="8" strokeLinecap="round"/>
              </g>
              <defs>
                <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0" stopColor="#e8f6f4"/>
                  <stop offset="1" stopColor="#fff"/>
                </linearGradient>
              </defs>
            </svg>
          </aside>

          <main className="forms" aria-live="polite">
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
              <div style={{display: 'flex', flexDirection: 'column'}}>
                <div style={{fontSize: '15px', fontWeight: '700', color: '#0b3'}}>Welcome</div>
                <div style={{color: 'var(--muted)', fontSize: '12px'}}>Secure Login for Patients & Staff</div>
              </div>
              <div style={{fontSize: '12px', color: 'var(--muted)'}}>
                Need help? <span className="inline-link" onClick={showHelp}>Contact support</span>
              </div>
            </div>

            <div className="tabs" role="tablist" aria-label="Authentication tabs">
              <button
                id="tabLogin"
                className={`tab ${activePanel === 'login' ? 'active' : ''}`}
                role="tab"
                aria-selected={activePanel === 'login'}
                aria-controls="panelLogin"
                onClick={() => setActivePanel('login')}
              >
                Login
              </button>
              <button
                id="tabSignup"
                className={`tab ${activePanel === 'signup' ? 'active' : ''}`}
                role="tab"
                aria-selected={activePanel === 'signup'}
                aria-controls="panelSignup"
                onClick={() => setActivePanel('signup')}
              >
                Sign up
              </button>
            </div>

            {/* Login Panel */}
            <div
              id="panelLogin"
              role="tabpanel"
              aria-labelledby="tabLogin"
              hidden={activePanel !== 'login'}
            >
              <form onSubmit={handleLogin} noValidate>
                <div className="field">
                  <label htmlFor="loginEmail">Email or Username</label>
                  <input
                    id="loginEmail"
                    type="text"
                    inputMode="email"
                    autoComplete="username"
                    placeholder="you@example.com or username"
                    value={loginForm.email}
                    onChange={(e) => handleInputChange('login', 'email', e.target.value)}
                    required
                    aria-describedby="loginEmailError"
                  />
                  <div id="loginEmailError" className="error" aria-live="polite">
                    {errors.loginEmail}
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="loginPassword">Password</label>
                  <input
                    id="loginPassword"
                    type="password"
                    autoComplete="current-password"
                    placeholder="Enter password"
                    value={loginForm.password}
                    onChange={(e) => handleInputChange('login', 'password', e.target.value)}
                    required
                    aria-describedby="loginPasswordError"
                  />
                  <span
                    className="icon"
                    title="Show/Hide password"
                    onClick={() => togglePasswordVisibility('loginPassword')}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M12 5c5 0 9 5 9 7s-4 7-9 7-9-5-9-7 4-7 9-7Z"
                        stroke="#567"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle cx="12" cy="12" r="2.4" stroke="#567" strokeWidth="1.4"/>
                    </svg>
                  </span>
                  <div id="loginPasswordError" className="error" aria-live="polite">
                    {errors.loginPassword}
                  </div>
                </div>

                <div style={{display: 'flex', gap: '10px', alignItems: 'center', justifyContent: 'space-between'}}>
                  <div className="muted-row">
                    <input id="remember" type="checkbox" style={{width: '16px', height: '16px', marginRight: '8px'}} />
                    <label htmlFor="remember" style={{fontSize: '13px', color: 'var(--muted)', margin: 0}}>
                      Remember me
                    </label>
                  </div>
                  <div>
                    <span className="inline-link" onClick={handleResetPassword}>
                      Forgot?
                    </span>
                  </div>
                </div>

                <div style={{display: 'flex', gap: '10px', marginTop: '6px'}}>
                  <button type="submit" className="btn" disabled={isSubmitting}>
                    {isSubmitting ? 'Signing in...' : 'Login'}
                  </button>
                  <button
                    type="button"
                    className="btn secondary"
                    onClick={() => setActivePanel('signup')}
                  >
                    Create account
                  </button>
                </div>

                {notices.login && (
                  <div className={`notice ${notices.login.includes('successfully') ? 'success' : 'error'}`}>
                    {notices.login}
                  </div>
                )}
              </form>
            </div>

            {/* Signup Panel */}
            <div
              id="panelSignup"
              role="tabpanel"
              aria-labelledby="tabSignup"
              hidden={activePanel !== 'signup'}
            >
              <form onSubmit={handleSignup} noValidate>
                <div className="field">
                  <label htmlFor="fullName">Full name</label>
                  <input
                    id="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="Jane Doe"
                    value={signupForm.fullName}
                    onChange={(e) => handleInputChange('signup', 'fullName', e.target.value)}
                    required
                    aria-describedby="nameError"
                  />
                  <div id="nameError" className="error" aria-live="polite">
                    {errors.name}
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="signupEmail">Email</label>
                  <input
                    id="signupEmail"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={signupForm.email}
                    onChange={(e) => handleInputChange('signup', 'email', e.target.value)}
                    required
                    aria-describedby="signupEmailError"
                  />
                  <div id="signupEmailError" className="error" aria-live="polite">
                    {errors.signupEmail}
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="signupPassword">Password</label>
                  <input
                    id="signupPassword"
                    type="password"
                    autoComplete="new-password"
                    placeholder="Create password"
                    value={signupForm.password}
                    onChange={(e) => handleInputChange('signup', 'password', e.target.value)}
                    required
                    aria-describedby="signupPasswordError"
                  />
                  <span
                    className="icon"
                    title="Show/Hide password"
                    onClick={() => togglePasswordVisibility('signupPassword')}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M12 5c5 0 9 5 9 7s-4 7-9 7-9-5-9-7 4-7 9-7Z"
                        stroke="#567"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle cx="12" cy="12" r="2.4" stroke="#567" strokeWidth="1.4"/>
                    </svg>
                  </span>
                  <div className="strength" aria-hidden="true">
                    <i style={{
                      width: `${passwordStrength * 25}%`,
                      background: getStrengthColor()
                    }}></i>
                  </div>
                  <div id="signupPasswordError" className="error" aria-live="polite">
                    {errors.signupPassword}
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="confirmPassword">Confirm password</label>
                  <input
                    id="confirmPassword"
                    type="password"
                    autoComplete="new-password"
                    placeholder="Repeat password"
                    value={signupForm.confirmPassword}
                    onChange={(e) => handleInputChange('signup', 'confirmPassword', e.target.value)}
                    required
                    aria-describedby="confirmPasswordError"
                  />
                  <span
                    className="icon"
                    title="Show/Hide password"
                    onClick={() => togglePasswordVisibility('confirmPassword')}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M12 5c5 0 9 5 9 7s-4 7-9 7-9-5-9-7 4-7 9-7Z"
                        stroke="#567"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle cx="12" cy="12" r="2.4" stroke="#567" strokeWidth="1.4"/>
                    </svg>
                  </span>
                  <div id="confirmPasswordError" className="error" aria-live="polite">
                    {errors.confirmPassword}
                  </div>
                </div>

                <div style={{display: 'flex', gap: '10px', marginTop: '6px'}}>
                  <button type="submit" className="btn" disabled={isSubmitting}>
                    {isSubmitting ? 'Creating...' : 'Sign up'}
                  </button>
                  <button
                    type="button"
                    className="btn secondary"
                    onClick={() => setActivePanel('login')}
                  >
                    Back to login
                  </button>
                </div>

                {notices.signup && (
                  <div className="notice success">
                    {notices.signup}
                  </div>
                )}
              </form>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Login;