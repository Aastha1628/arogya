import React, { useState, useEffect, useRef } from 'react';
import './records.css';

const Records = () => {
  const [reports, setReports] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [stagedFiles, setStagedFiles] = useState([]);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showProfilePanel, setShowProfilePanel] = useState(false);
  const [profile, setProfile] = useState({
    fullName: 'Aastha Sharma',
    email: 'aastha@example.com',
    patientId: 'P1001',
    role: 'patient',
    avatar: ''
  });
  const [uploadForm, setUploadForm] = useState({
    reportTitle: '',
    doctorName: '',
    reportType: 'lab',
    reportDate: new Date().toISOString().slice(0, 10)
  });

  const fileInputRef = useRef(null);
  const dropAreaRef = useRef(null);
  const avatarInputRef = useRef(null);

  const STORAGE_KEY = 'smartclinic_reports_v1';
  const PROFILE_KEY = 'smartclinic_profile_v1';

  // Initialize data
  useEffect(() => {
    seedDemo();
    loadProfile();
    loadReports();
  }, []);

  const cryptoRandom = () => Math.random().toString(36).slice(2, 10);

  const seedDemo = () => {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (existing.length > 0) return;
    
    const demo = [
      {
        id: cryptoRandom(),
        title: 'Complete Blood Count',
        doctor: 'Dr. Mehra',
        type: 'lab',
        date: '2025-10-10',
        filename: 'cbc_report.pdf',
        mime: 'application/pdf',
        data: '',
        uploadedAt: new Date().toISOString()
      },
      {
        id: cryptoRandom(),
        title: 'Chest X-Ray',
        doctor: 'Dr. Kapoor',
        type: 'scan',
        date: '2025-09-02',
        filename: 'chest_xray.jpg',
        mime: 'image/jpeg',
        data: '',
        uploadedAt: new Date().toISOString()
      },
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(demo));
    setReports(demo);
  };

  const loadProfile = () => {
    const savedProfile = JSON.parse(localStorage.getItem(PROFILE_KEY) || '{}');
    const defaultProfile = {
      fullName: 'Aastha Sharma',
      email: 'aastha@example.com',
      patientId: 'P1001',
      role: 'patient',
      avatar: ''
    };
    const mergedProfile = { ...defaultProfile, ...savedProfile };
    setProfile(mergedProfile);
  };

  const loadReports = () => {
    const list = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    setReports(list);
  };

  // Filter reports
  const filteredReports = reports.filter(report => {
    const matchesSearch = searchTerm === '' || 
      report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.doctor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.filename.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = typeFilter === 'all' || report.type === typeFilter;
    const matchesFromDate = fromDate === '' || report.date >= fromDate;
    const matchesToDate = toDate === '' || report.date <= toDate;

    return matchesSearch && matchesType && matchesFromDate && matchesToDate;
  });

  const typeLabel = (type) => {
    const labels = {
      lab: 'Lab Report',
      scan: 'Scan / Radiology',
      presc: 'Prescription'
    };
    return labels[type] || type;
  };

  // File handling
  const handleFilesAdded = (files) => {
    const validFiles = Array.from(files).filter(f => f.size <= 10 * 1024 * 1024);
    if (validFiles.length !== files.length) {
      alert('Some files were too large (max 10MB)');
    }
    setStagedFiles(prev => [...prev, ...validFiles]);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.currentTarget.classList.add('drag');
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove('drag');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove('drag');
    handleFilesAdded(e.dataTransfer.files);
  };

  const removeStaged = (index) => {
    setStagedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const fileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleUpload = async () => {
    const { reportTitle, doctorName, reportType, reportDate } = uploadForm;

    if (stagedFiles.length === 0) {
      alert('Please select at least one file to upload.');
      return;
    }

    const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');

    try {
      for (const file of stagedFiles) {
        const b64 = await fileToBase64(file);
        existing.push({
          id: cryptoRandom(),
          title: reportTitle || 'Untitled Report',
          doctor: doctorName || 'Unknown Doctor',
          type: reportType,
          date: reportDate,
          filename: file.name,
          mime: file.type,
          data: b64,
          uploadedAt: new Date().toISOString()
        });
      }

      localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
      setStagedFiles([]);
      setUploadForm({
        reportTitle: '',
        doctorName: '',
        reportType: 'lab',
        reportDate: new Date().toISOString().slice(0, 10)
      });
      setShowUploadModal(false);
      loadReports();
      alert(`Uploaded ${stagedFiles.length} report(s) successfully!`);
    } catch (error) {
      alert('Error uploading files. Please try again.');
    }
  };

  const viewReport = (id) => {
    const report = reports.find(r => r.id === id);
    if (!report) {
      alert('Report not found');
      return;
    }

    const w = window.open();
    w.document.title = report.filename;
    if (report.mime.startsWith('image')) {
      w.document.body.style.margin = '0';
      const img = w.document.createElement('img');
      img.src = report.data;
      img.style.maxWidth = '100%';
      img.style.display = 'block';
      img.style.margin = '0 auto';
      w.document.body.appendChild(img);
    } else {
      const iframe = w.document.createElement('iframe');
      iframe.src = report.data;
      iframe.style.width = '100%';
      iframe.style.height = '100vh';
      iframe.style.border = '0';
      w.document.body.appendChild(iframe);
    }
  };

  const downloadReport = (id) => {
    const report = reports.find(r => r.id === id);
    if (!report) {
      alert('Report not found');
      return;
    }
    const a = document.createElement('a');
    a.href = report.data;
    a.download = report.filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const deleteReport = (id) => {
    if (!window.confirm('Delete this report?')) return;
    const updatedReports = reports.filter(r => r.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedReports));
    setReports(updatedReports);
  };

  const exportList = () => {
    const headers = ['Title', 'Filename', 'Type', 'Doctor', 'Date', 'UploadedAt'];
    const rows = reports.map(r => [r.title, r.filename, r.type, r.doctor, r.date, r.uploadedAt]);
    const csv = [headers.join(','), ...rows.map(r => r.map(c => `"${String(c || '').replace(/"/g, '""')}"`).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'reports.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  // Profile functions
  const saveProfile = () => {
    const updatedProfile = { ...profile };
    localStorage.setItem(PROFILE_KEY, JSON.stringify(updatedProfile));
    setProfile(updatedProfile);
    alert('Profile saved');
    setShowProfilePanel(false);

    if (updatedProfile.role === 'patient' && updatedProfile.patientId) {
      setSearchTerm(updatedProfile.patientId);
      setFromDate('');
      setToDate('');
      setTypeFilter('all');
    }
  };

  const signOut = () => {
    if (!window.confirm('Sign out and clear profile?')) return;
    localStorage.removeItem(PROFILE_KEY);
    loadProfile();
    alert('Signed out (local demo).');
    setShowProfilePanel(false);
  };

  const usePatientFilter = () => {
    if (!profile.patientId) {
      alert('No Patient ID set');
      return;
    }
    setSearchTerm(profile.patientId);
    setShowProfilePanel(false);
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      alert('Avatar too large (max 2MB).');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      setProfile(prev => ({ ...prev, avatar: ev.target?.result }));
    };
    reader.readAsDataURL(file);
  };

  const initials = (name) => {
    return (name || '').split(' ').map(s => s[0]).slice(0, 2).join('').toUpperCase();
  };

  const filterStatus = (type) => {
    setTypeFilter(type === 'all' ? 'all' : type);
  };

  const clearDates = () => {
    setFromDate('');
    setToDate('');
  };

  const handleSidebarUpload = (e) => {
    e.preventDefault();
    setShowUploadModal(true);
  };

  return (
    <div className="records-page">
      <div className="records-container">
        <div className="records-inner-container">
          <header className="records-header">
            <div className="records-brand">
              <div className="records-logo">SC</div>
              <div>
                <h1>Aarogya Clinic — Patient Reports</h1>
                <div className="records-muted records-small">Securely manage and view your medical reports</div>
              </div>
            </div>
            <div className="records-header-actions">
              <div className="records-small records-muted">Signed in as <strong>{profile.fullName}</strong></div>
              <button className="records-btn records-ghost" onClick={() => setShowProfilePanel(!showProfilePanel)}>
                My Profile
              </button>
            </div>
          </header>

          <div className="records-grid">
            <aside className="records-sidebar records-card">
              <div className="records-section">
                <div className="records-section-header">
                  <strong>Reports</strong>
                  <span className="records-muted records-small">Total: <span>{filteredReports.length}</span></span>
                </div>
                <div 
                  className={`records-nav-item ${typeFilter === 'all' ? 'records-active' : ''}`} 
                  onClick={() => filterStatus('all')}
                >
                  <i className="fa-regular fa-folder-open"></i> All
                </div>
                <div 
                  className={`records-nav-item ${typeFilter === 'lab' ? 'records-active' : ''}`} 
                  onClick={() => filterStatus('lab')}
                >
                  <i className="fa-solid fa-vial"></i> Lab Reports
                </div>
                <div 
                  className={`records-nav-item ${typeFilter === 'scan' ? 'records-active' : ''}`} 
                  onClick={() => filterStatus('scan')}
                >
                  <i className="fa-solid fa-x-ray"></i> Scans & Radiology
                </div>
                <div 
                  className={`records-nav-item ${typeFilter === 'presc' ? 'records-active' : ''}`} 
                  onClick={() => filterStatus('presc')}
                >
                  <i className="fa-solid fa-file-prescription"></i> Prescriptions
                </div>
              </div>

              <div className="records-section">
                <strong>Quick Actions</strong>
                <button className="records-cta" onClick={handleSidebarUpload}>
                  <i className="fa-solid fa-upload"></i> Upload Report
                </button>
                <button className="records-cta records-secondary" onClick={exportList}>
                  <i className="fa-solid fa-download"></i> Export List
                </button>
              </div>

              <div className="records-section records-small records-muted">
                <strong>Note</strong>
                <p>Reports are stored securely in your browser.</p>
              </div>
            </aside>

            <main className="records-main-content records-no-gap">
              <div className="records-card records-reports-card records-no-gap">
                <div className="records-controls-header">
                  <div className="records-controls">
                    <div className="records-search">
                      <input
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search by test name, doctor or file"
                      />
                      <select 
                        value={typeFilter} 
                        onChange={(e) => setTypeFilter(e.target.value)}
                        className="records-pill"
                      >
                        <option value="all">All Types</option>
                        <option value="lab">Lab Report</option>
                        <option value="scan">Scan / Radiology</option>
                        <option value="presc">Prescription</option>
                      </select>
                    </div>
                    <div className="records-filters">
                      <input
                        type="date"
                        value={fromDate}
                        onChange={(e) => setFromDate(e.target.value)}
                        className="records-date"
                      />
                      <input
                        type="date"
                        value={toDate}
                        onChange={(e) => setToDate(e.target.value)}
                        className="records-date"
                      />
                      <button className="records-btn records-ghost" onClick={clearDates}>
                        Clear
                      </button>
                    </div>
                  </div>
                  <div className="records-right-actions">
                    <button className="records-btn records-primary" onClick={() => setShowUploadModal(true)}>
                      <i className="fa-solid fa-file-medical"></i> Upload
                    </button>
                    <button className="records-btn records-ghost" onClick={exportList}>
                      <i className="fa-solid fa-download"></i> Export List
                    </button>
                  </div>
                </div>

                <div className="records-reports-list">
                  {filteredReports.length === 0 ? (
                    <div className="records-empty-state">
                      <i className="fa-regular fa-folder-open"></i>
                      <p>No reports found for selected filters.</p>
                    </div>
                  ) : (
                    <table className="records-table">
                      <thead>
                        <tr>
                          <th>Report</th>
                          <th>Type</th>
                          <th>Doctor</th>
                          <th>Date</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredReports.map(report => (
                          <tr key={report.id}>
                            <td>
                              <div className="records-report-title">{report.title}</div>
                              <div className="records-meta">
                                {report.filename} •{' '}
                                <span className="records-muted records-small">
                                  Uploaded {new Date(report.uploadedAt).toLocaleDateString()}
                                </span>
                              </div>
                            </td>
                            <td>
                              <span className={`records-pill records-${report.type}`}>{typeLabel(report.type)}</span>
                            </td>
                            <td>{report.doctor}</td>
                            <td>{report.date}</td>
                            <td>
                              <div className="records-action-buttons">
                                <button className="records-btn records-ghost" onClick={() => viewReport(report.id)} title="View">
                                  <i className="fa-regular fa-eye"></i>
                                </button>
                                <button className="records-btn records-ghost" onClick={() => downloadReport(report.id)} title="Download">
                                  <i className="fa-solid fa-download"></i>
                                </button>
                                <button className="records-btn records-ghost" onClick={() => deleteReport(report.id)} title="Delete">
                                  <i className="fa-solid fa-trash"></i>
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>

              {showUploadModal && (
                <div className="records-upload-modal-overlay">
                  <div className="records-card records-upload-modal">
                    <h3>Upload Report</h3>
                    <div 
                      className="records-upload-area"
                      ref={dropAreaRef}
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <input 
                        ref={fileInputRef}
                        type="file" 
                        accept="application/pdf,image/*" 
                        multiple 
                        onChange={(e) => handleFilesAdded(e.target.files || [])}
                        style={{ display: 'none' }}
                      />
                      <div className="records-upload-content">
                        <i className="fa-solid fa-cloud-upload-alt"></i>
                        <p>Drag & drop files here or click to select</p>
                        <p className="records-muted records-small">
                          PDFs, JPG/PNG supported. Max 10 MB per file.
                        </p>
                      </div>
                    </div>

                    <div className="records-upload-form">
                      <input
                        value={uploadForm.reportTitle}
                        onChange={(e) => setUploadForm({...uploadForm, reportTitle: e.target.value})}
                        placeholder="Report title / test name"
                        className="records-form-input"
                      />
                      <input
                        value={uploadForm.doctorName}
                        onChange={(e) => setUploadForm({...uploadForm, doctorName: e.target.value})}
                        placeholder="Doctor's name"
                        className="records-form-input"
                      />
                      <select
                        value={uploadForm.reportType}
                        onChange={(e) => setUploadForm({...uploadForm, reportType: e.target.value})}
                        className="records-form-select"
                      >
                        <option value="lab">Lab Report</option>
                        <option value="scan">Scan / Radiology</option>
                        <option value="presc">Prescription</option>
                      </select>
                    </div>

                    <div className="records-upload-actions">
                      <input
                        type="date"
                        value={uploadForm.reportDate}
                        onChange={(e) => setUploadForm({...uploadForm, reportDate: e.target.value})}
                        className="records-date-input"
                      />
                      <button className="records-btn records-primary" onClick={handleUpload}>
                        Upload {stagedFiles.length > 0 ? `(${stagedFiles.length})` : ''}
                      </button>
                      <button className="records-btn records-ghost" onClick={() => setShowUploadModal(false)}>
                        Cancel
                      </button>
                      <div className="records-file-count">
                        Selected: <span>{stagedFiles.length}</span>
                      </div>
                    </div>

                    {stagedFiles.length > 0 && (
                      <div className="records-staged-files">
                        <h4>Files to Upload:</h4>
                        <div className="records-staged-files-grid">
                          {stagedFiles.map((file, index) => (
                            <div key={index} className="records-staged-file">
                              <div className="records-file-preview">
                                {file.type.startsWith('image') ? 
                                  <i className="fa-regular fa-image"></i> : 
                                  <i className="fa-regular fa-file-pdf"></i>
                                }
                              </div>
                              <div className="records-file-info">
                                <div className="records-file-name">{file.name}</div>
                                <div className="records-file-size">{Math.round(file.size / 1024)} KB</div>
                              </div>
                              <button className="records-btn records-ghost records-remove-btn" onClick={() => removeStaged(index)}>
                                <i className="fa-solid fa-times"></i>
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </main>
          </div>
        </div>

        {showProfilePanel && (
          <div className="records-profile-panel-overlay">
            <div className="records-profile-panel">
              <div className="records-profile-header">
                <div className="records-profile-info">
                  <div 
                    className="records-avatar"
                    style={profile.avatar ? { 
                      backgroundImage: `url(${profile.avatar})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center'
                    } : {}}
                  >
                    {!profile.avatar && initials(profile.fullName)}
                  </div>
                  <div>
                    <div className="records-profile-name">{profile.fullName}</div>
                    <div className="records-muted records-small">{profile.email}</div>
                  </div>
                </div>
                <button className="records-btn records-ghost records-close-btn" onClick={() => setShowProfilePanel(false)}>
                  <i className="fa-solid fa-times"></i>
                </button>
              </div>

              <div className="records-profile-form">
                <div className="records-form-group">
                  <label>Full name</label>
                  <input
                    value={profile.fullName}
                    onChange={(e) => setProfile({...profile, fullName: e.target.value})}
                    type="text"
                    placeholder="Full name"
                  />
                </div>
                <div className="records-form-group">
                  <label>Email</label>
                  <input
                    value={profile.email}
                    onChange={(e) => setProfile({...profile, email: e.target.value})}
                    type="email"
                    placeholder="email@example.com"
                  />
                </div>
                <div className="records-form-group">
                  <label>Patient ID (if patient)</label>
                  <input
                    value={profile.patientId}
                    onChange={(e) => setProfile({...profile, patientId: e.target.value})}
                    type="text"
                    placeholder="e.g. P1001"
                  />
                </div>
                <div className="records-form-row">
                  <div className="records-form-group">
                    <label>Role</label>
                    <select
                      value={profile.role}
                      onChange={(e) => setProfile({...profile, role: e.target.value})}
                    >
                      <option value="patient">Patient</option>
                      <option value="doctor">Doctor</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                  <div className="records-form-group">
                    <label>Avatar</label>
                    <input
                      ref={avatarInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarUpload}
                      style={{ display: 'none' }}
                    />
                    <button className="records-btn records-ghost" onClick={() => avatarInputRef.current?.click()}>
                      Upload
                    </button>
                  </div>
                </div>
              </div>

              <div className="records-profile-actions">
                <button className="records-btn records-primary" onClick={saveProfile}>Save Profile</button>
                <button className="records-btn records-ghost" onClick={usePatientFilter}>Use Patient ID to Filter</button>
                <button className="records-btn records-ghost records-warning" onClick={signOut}>
                  Sign Out
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Records;