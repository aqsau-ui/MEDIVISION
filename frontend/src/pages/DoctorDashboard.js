import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DoctorLayout from '../components/DoctorLayout';
import './DoctorDashboard.css';

function DoctorDashboard() {
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [activeCard, setActiveCard] = useState(null);

  useEffect(() => {
    const doctorData = localStorage.getItem('doctor');
    if (!doctorData) {
      navigate('/doctor-login');
    } else {
      setDoctor(JSON.parse(doctorData));
    }
  }, [navigate]);

  const handleCardClick = (cardName) => {
    setActiveCard(activeCard === cardName ? null : cardName);
  };

  if (!doctor) {
    return null;
  }

  return (
    <DoctorLayout>
      <div className="dashboard-content">
        {/* Dashboard Title Section */}
        <div className="dashboard-title-section">
          <h1 className="dashboard-main-title">Professional Dashboard</h1>
          <p className="dashboard-main-subtitle">Monitor and manage patient cases</p>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div 
            className={`stat-card total ${activeCard === 'total' ? 'active' : ''}`}
            onClick={() => handleCardClick('total')}
            role="button"
            tabIndex={0}
          >
            <div className="card-background"></div>
            <div className="stat-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
            </div>
            <div className="stat-content">
              <div className="stat-number">0</div>
              <div className="stat-label">Total Cases</div>
              <div className="stat-description">All registered patients</div>
            </div>
          </div>

          <div 
            className={`stat-card pending ${activeCard === 'pending' ? 'active' : ''}`}
            onClick={() => handleCardClick('pending')}
            role="button"
            tabIndex={0}
          >
            <div className="card-background"></div>
            <div className="stat-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
            </div>
            <div className="stat-content">
              <div className="stat-number">0</div>
              <div className="stat-label">Pending Cases</div>
              <div className="stat-description">Awaiting your review</div>
            </div>
          </div>

          <div 
            className={`stat-card completed ${activeCard === 'completed' ? 'active' : ''}`}
            onClick={() => handleCardClick('completed')}
            role="button"
            tabIndex={0}
          >
            <div className="card-background"></div>
            <div className="stat-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
            </div>
            <div className="stat-content">
              <div className="stat-number">0</div>
              <div className="stat-label">Completed Cases</div>
              <div className="stat-description">Successfully treated</div>
            </div>
          </div>

          <div 
            className={`stat-card diseases ${activeCard === 'diseases' ? 'active' : ''}`}
            onClick={() => handleCardClick('diseases')}
            role="button"
            tabIndex={0}
          >
            <div className="card-background"></div>
            <div className="diseases-header">
              <div className="stat-icon diseases-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 11l3 3L22 4"></path>
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
                </svg>
              </div>
              <div className="stat-label">Detected Diseases</div>
            </div>
            
            <div className="diseases-content">
              <div className="diseases-chart">
                <svg viewBox="0 0 100 100" className="pie-chart">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#10b981" strokeWidth="20" 
                    strokeDasharray="75.4 251.2" transform="rotate(-90 50 50)" />
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#f59e0b" strokeWidth="20" 
                    strokeDasharray="62.8 251.2" strokeDashoffset="-75.4" transform="rotate(-90 50 50)" />
                </svg>
                <div className="chart-center">
                  <div className="total-diseases">0</div>
                  <div className="total-label">Total</div>
                </div>
              </div>
              
              <div className="diseases-breakdown">
                <div className="disease-item">
                  <div className="disease-indicator tb"></div>
                  <div className="disease-info">
                    <span className="disease-name">Tuberculosis</span>
                    <span className="disease-count">0</span>
                  </div>
                </div>
                <div className="disease-item">
                  <div className="disease-indicator pneumonia"></div>
                  <div className="disease-info">
                    <span className="disease-name">Pneumonia</span>
                    <span className="disease-count">0</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity Section */}
        <div className="recent-cases-container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Recent Activity</h2>
              <p className="section-subtitle">Latest patient case updates</p>
            </div>
            <button className="view-all-btn" onClick={() => navigate('/doctor/all-patients')}>
              View All Patients
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>
          <div className="cases-content">
            <div className="empty-state">
              <div className="empty-illustration">
                <svg className="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
              </div>
              <h3 className="empty-title">No recent activity</h3>
              <p className="empty-text">When patients submit cases, they will appear here</p>
              <button className="empty-action-btn" onClick={() => navigate('/doctor/all-patients')}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
                View All Patients
              </button>
            </div>
          </div>
        </div>
      </div>
    </DoctorLayout>
  );
}

export default DoctorDashboard;
