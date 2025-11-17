import React, { useState, useEffect } from 'react';
import './checkup.css';

const Checkup = () => {
  const [checkups, setCheckups] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    doctor: '',
    type: 'general',
    date: new Date().toISOString().slice(0, 10),
    status: 'upcoming',
    notes: ''
  });
  const [toast, setToast] = useState({ show: false, message: '' });

  const STORAGE_KEY = 'smartclinic_checkups_v1';

  // Initialize with sample data
  useEffect(() => {
    const existing = localStorage.getItem(STORAGE_KEY);
    if (!existing) {
      const sampleData = [
        {
          id: rand(),
          title: 'General Health Checkup',
          doctor: 'Dr. Mehra',
          type: 'general',
          date: '2025-10-28',
          status: 'upcoming',
          notes: 'Routine annual examination including blood pressure, weight, and basic health screening',
          createdAt: new Date().toISOString()
        },
        {
          id: rand(),
          title: 'Blood Sugar Test',
          doctor: 'Dr. Gupta',
          type: 'lab',
          date: '2025-09-15',
          status: 'completed',
          notes: 'Fasting blood glucose test for diabetes screening',
          createdAt: new Date().toISOString()
        },
        {
          id: rand(),
          title: 'Cardiac Stress Test',
          doctor: 'Dr. Kapoor',
          type: 'scan',
          date: '2025-11-05',
          status: 'upcoming',
          notes: 'Treadmill test to evaluate heart function under stress',
          createdAt: new Date().toISOString()
        },
        {
          id: rand(),
          title: 'Thyroid Function Test',
          doctor: 'Dr. Sharma',
          type: 'lab',
          date: '2025-08-20',
          status: 'completed',
          notes: 'Complete thyroid panel including TSH, T3, T4 levels',
          createdAt: new Date().toISOString()
        }
      ];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleData));
      setCheckups(sampleData);
    } else {
      setCheckups(JSON.parse(existing));
    }
  }, []);

  const rand = () => Math.random().toString(36).slice(2, 10);

  const showToast = (message, timeout = 3000) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: '' }), timeout);
  };

  // Filter and render checkups
  const filteredCheckups = checkups.filter(checkup => {
    const matchesSearch = !searchQuery || 
      checkup.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      checkup.doctor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      checkup.notes.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesType = typeFilter === 'all' || checkup.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || checkup.status === statusFilter;
    const matchesFromDate = !fromDate || checkup.date >= fromDate;
    const matchesToDate = !toDate || checkup.date <= toDate;

    return matchesSearch && matchesType && matchesStatus && matchesFromDate && matchesToDate;
  }).sort((a, b) => new Date(a.date) - new Date(b.date));

  const typeLabel = (type) => {
    const labels = {
      general: 'General Checkup',
      lab: 'Laboratory Test',
      scan: 'Radiology / Scan'
    };
    return labels[type] || type;
  };

  const getTypeIcon = (type) => {
    const icons = {
      general: 'fa-solid fa-stethoscope',
      lab: 'fa-solid fa-vial',
      scan: 'fa-solid fa-x-ray'
    };
    return icons[type] || 'fa-solid fa-calendar-check';
  };

  const getStatusIcon = (status) => {
    const icons = {
      upcoming: 'fa-solid fa-clock',
      completed: 'fa-solid fa-check-circle',
      cancelled: 'fa-solid fa-ban'
    };
    return icons[status] || 'fa-solid fa-circle';
  };

  const getStatusColor = (status) => {
    const colors = {
      upcoming: '#f59e0b',
      completed: '#10b981',
      cancelled: '#ef4444'
    };
    return colors[status] || '#6b7280';
  };

  const viewCheckup = (id) => {
    const checkup = checkups.find(x => x.id === id);
    if (!checkup) {
      showToast('Checkup not found');
      return;
    }
    
    const content = `
Checkup Details:

📋 ${checkup.title}
👨‍⚕️ Doctor: ${checkup.doctor}
📅 Date: ${checkup.date}
🔬 Type: ${typeLabel(checkup.type)}
📊 Status: ${checkup.status.charAt(0).toUpperCase() + checkup.status.slice(1)}
📝 Notes: ${checkup.notes || 'No additional notes'}

Created: ${new Date(checkup.createdAt).toLocaleDateString()}
    `;
    
    alert(content);
  };

  const openForm = () => {
    setEditingId('');
    setFormData({
      title: '',
      doctor: '',
      type: 'general',
      date: new Date().toISOString().slice(0, 10),
      status: 'upcoming',
      notes: ''
    });
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
  };

  const openEdit = (id) => {
    const checkup = checkups.find(x => x.id === id);
    if (!checkup) {
      showToast('Checkup not found');
      return;
    }
    setEditingId(id);
    setFormData({
      title: checkup.title,
      doctor: checkup.doctor,
      type: checkup.type,
      date: checkup.date,
      status: checkup.status,
      notes: checkup.notes || ''
    });
    setShowForm(true);
  };

  const saveCheckup = () => {
    const { title, doctor, type, date, status, notes } = formData;

    if (!title.trim() || !doctor.trim() || !date) {
      alert('Please fill all required fields: Title, Doctor, and Date');
      return;
    }

    const updatedCheckups = [...checkups];

    if (editingId) {
      const index = updatedCheckups.findIndex(x => x.id === editingId);
      if (index === -1) {
        showToast('Record not found');
        return;
      }
      updatedCheckups[index] = {
        ...updatedCheckups[index],
        title: title.trim(),
        doctor: doctor.trim(),
        type,
        date,
        status,
        notes: notes.trim()
      };
      showToast('Checkup updated successfully');
    } else {
      const newCheckup = {
        id: rand(),
        title: title.trim(),
        doctor: doctor.trim(),
        type,
        date,
        status,
        notes: notes.trim(),
        createdAt: new Date().toISOString()
      };
      updatedCheckups.push(newCheckup);
      showToast('New checkup scheduled successfully');
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedCheckups));
    setCheckups(updatedCheckups);
    closeForm();
  };

  const deleteCheckup = (id) => {
    if (!window.confirm('Are you sure you want to delete this checkup?')) return;
    const updatedCheckups = checkups.filter(x => x.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedCheckups));
    setCheckups(updatedCheckups);
    showToast('Checkup deleted successfully');
  };

  const changeStatus = (id, newStatus) => {
    const updatedCheckups = checkups.map(checkup => 
      checkup.id === id ? { ...checkup, status: newStatus } : checkup
    );
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedCheckups));
    setCheckups(updatedCheckups);
    showToast(`Status updated to ${newStatus}`);
  };

  const clearFilters = () => {
    setSearchQuery('');
    setTypeFilter('all');
    setStatusFilter('all');
    setFromDate('');
    setToDate('');
  };

  const today = new Date().toISOString().slice(0, 10);

  return (
    <div className="checkup-page">
      {/* Header */}
      <header className="checkup-header">
        <div className="header-content">
          <div className="header-text">
            <h1>Health Checkups</h1>
            <p className="header-subtitle">Manage your medical checkups, tests, and appointments in one place</p>
          </div>
          <div className="header-actions">
            <div className="stats-badge">
              <i className="fas fa-calendar-check"></i>
              {filteredCheckups.length} Checkups
            </div>
            <button className="btn btn-primary" onClick={openForm}>
              <i className="fas fa-plus"></i>
              New Checkup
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
              placeholder="Search checkups, doctors, or notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filter-group">
            <select 
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Types</option>
              <option value="general">General Checkup</option>
              <option value="lab">Lab Test</option>
              <option value="scan">Radiology</option>
            </select>
          </div>

          <div className="filter-group">
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Status</option>
              <option value="upcoming">Upcoming</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          <div className="filter-group">
            <input 
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="filter-select"
              placeholder="From Date"
            />
          </div>

          <div className="filter-group">
            <input 
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="filter-select"
              placeholder="To Date"
            />
          </div>

          <button className="btn btn-outline reset-btn" onClick={clearFilters}>
            <i className="fas fa-refresh"></i>
            Reset
          </button>
        </div>
      </section>

      {/* Main Content */}
      <section className="checkups-section">
        <div className="section-header">
          <h2>Your Checkups</h2>
          <span className="results-count">{filteredCheckups.length} checkups found</span>
        </div>

        {filteredCheckups.length === 0 ? (
          <div className="empty-state">
            <i className="fas fa-calendar-times empty-icon"></i>
            <h3>No Checkups Found</h3>
            <p>No checkups match your current filters. Try adjusting your search criteria.</p>
            <button className="btn btn-primary" onClick={clearFilters}>
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="checkups-grid">
            {filteredCheckups.map(checkup => {
              const isPast = checkup.date < today && checkup.status === 'upcoming';
              const statusText = isPast ? 'Missed' : 
                               (checkup.status.charAt(0).toUpperCase() + checkup.status.slice(1));
              
              return (
                <div key={checkup.id} className="checkup-card">
                  <div className="card-header">
                    <div className="type-icon">
                      <i className={getTypeIcon(checkup.type)}></i>
                    </div>
                    <div className="checkup-info">
                      <h3 className="checkup-title">{checkup.title}</h3>
                      <p className="checkup-doctor">
                        <i className="fas fa-user-md"></i>
                        {checkup.doctor}
                      </p>
                    </div>
                    <div className="status-badge" style={{ backgroundColor: getStatusColor(checkup.status) }}>
                      <i className={getStatusIcon(checkup.status)}></i>
                      {statusText}
                    </div>
                  </div>

                  <div className="card-body">
                    <div className="checkup-details">
                      <div className="detail-item">
                        <i className="fas fa-calendar"></i>
                        <span>{new Date(checkup.date).toLocaleDateString('en-IN', { 
                          weekday: 'short', 
                          year: 'numeric', 
                          month: 'short', 
                          day: 'numeric' 
                        })}</span>
                      </div>
                      <div className="detail-item">
                        <i className="fas fa-tag"></i>
                        <span>{typeLabel(checkup.type)}</span>
                      </div>
                      {checkup.notes && (
                        <div className="detail-item">
                          <i className="fas fa-file-medical"></i>
                          <span className="notes-preview">{checkup.notes}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="card-footer">
                    <button 
                      className="btn btn-outline"
                      onClick={() => viewCheckup(checkup.id)}
                    >
                      <i className="fas fa-eye"></i>
                      View
                    </button>
                    <button 
                      className="btn btn-outline"
                      onClick={() => openEdit(checkup.id)}
                    >
                      <i className="fas fa-edit"></i>
                      Edit
                    </button>
                    {checkup.status === 'upcoming' && (
                      <>
                        <button 
                          className="btn btn-success"
                          onClick={() => changeStatus(checkup.id, 'completed')}
                        >
                          <i className="fas fa-check"></i>
                          Complete
                        </button>
                        <button 
                          className="btn btn-danger"
                          onClick={() => changeStatus(checkup.id, 'cancelled')}
                        >
                          <i className="fas fa-times"></i>
                          Cancel
                        </button>
                      </>
                    )}
                    <button 
                      className="btn btn-danger"
                      onClick={() => deleteCheckup(checkup.id)}
                    >
                      <i className="fas fa-trash"></i>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Checkup Form Modal */}
      {showForm && (
        <div className="modal-overlay" onClick={closeForm}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeForm}>
              <i className="fas fa-times"></i>
            </button>
            
            <div className="modal-content">
              <h2>{editingId ? 'Edit Checkup' : 'Schedule New Checkup'}</h2>
              
              <div className="checkup-form">
                <div className="form-group">
                  <label>Checkup Title *</label>
                  <input 
                    type="text"
                    placeholder="e.g., General Health Checkup, Blood Test, etc."
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    className="form-input"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Doctor's Name *</label>
                    <input 
                      type="text"
                      placeholder="Dr. Name"
                      value={formData.doctor}
                      onChange={(e) => setFormData({...formData, doctor: e.target.value})}
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <label>Checkup Type *</label>
                    <select 
                      value={formData.type}
                      onChange={(e) => setFormData({...formData, type: e.target.value})}
                      className="form-input"
                    >
                      <option value="general">General Checkup</option>
                      <option value="lab">Laboratory Test</option>
                      <option value="scan">Radiology / Scan</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Date *</label>
                    <input 
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <label>Status *</label>
                    <select 
                      value={formData.status}
                      onChange={(e) => setFormData({...formData, status: e.target.value})}
                      className="form-input"
                    >
                      <option value="upcoming">Upcoming</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>Notes & Instructions</label>
                  <textarea 
                    placeholder="Any special instructions, preparation requirements, or additional notes..."
                    value={formData.notes}
                    onChange={(e) => setFormData({...formData, notes: e.target.value})}
                    className="form-input"
                    rows="4"
                  />
                </div>
              </div>

              <div className="modal-actions">
                <button className="btn btn-primary" onClick={saveCheckup}>
                  {editingId ? 'Update Checkup' : 'Schedule Checkup'}
                </button>
                <button className="btn btn-outline" onClick={closeForm}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast.show && (
        <div className="toast-notification">
          <i className="fas fa-check-circle"></i>
          {toast.message}
        </div>
      )}
    </div>
  );
};

export default Checkup;