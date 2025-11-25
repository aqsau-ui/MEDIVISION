import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';
import './PatientProfile.css';

const PatientProfile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const [formData, setFormData] = useState({
    age: '',
    gender: '',
    smokingStatus: '',
    symptoms: [],
    medicalConditions: [],
    allergiesMedications: '',
    xrayFile: null
  });

  useEffect(() => {
    const userData = localStorage.getItem('patientData');
    if (!userData) {
      navigate('/patient-login');
    } else {
      setUser(JSON.parse(userData));
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('patientData');
    navigate('/patient-login');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCheckboxChange = (e, field) => {
    const { value, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [field]: checked 
        ? [...prev[field], value]
        : prev[field].filter(item => item !== value)
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData(prev => ({
      ...prev,
      xrayFile: file
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Add form submission logic here
  };

  if (!user) {
    return null;
  }

  return (
    <div className="patient-profile-page">
      {/* Top Navigation Bar */}
      <nav className="dashboard-top-nav">
        <div className="nav-left">
          <Logo size="medium" />
        </div>
        <div className="nav-right">
          <div className="user-menu" onClick={() => setShowDropdown(!showDropdown)}>
            <div className="user-avatar">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <span className="user-name">{user.fullName || 'John Doe'}</span>
            <svg className="dropdown-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="6 9 12 15 18 9" />
            </svg>
            
            {showDropdown && (
              <div className="user-dropdown">
                <button onClick={handleLogout} className="logout-btn">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                    <polyline points="16 17 21 12 16 7" />
                    <line x1="21" y1="12" x2="9" y2="12" />
                  </svg>
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="dashboard-content">
        {/* Left Sidebar */}
        <aside className="dashboard-sidebar">
          <nav className="sidebar-nav">
            <a href="/patient-dashboard" className="nav-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
              <span>Home</span>
            </a>

            <a href="/patient-profile" className="nav-item active">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
              <span>Patient Profile & Upload</span>
            </a>

            <a href="#progress" className="nav-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
              </svg>
              <span>Progress Detection</span>
            </a>

            <a href="#report" className="nav-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
              <span>Review Report</span>
            </a>

            <a href="#doctors" className="nav-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
              <span>Doctors Recommendation</span>
            </a>

            <a href="#avatar" className="nav-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              <span>Dr Avatar</span>
            </a>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="profile-main">
          <div className="profile-container">
            <div className="profile-header">
              <h1 className="profile-title">Complete Your Profile & Upload X-ray</h1>
              <p className="profile-subtitle">All fields are important for accurate diagnosis</p>
            </div>

            <form onSubmit={handleSubmit} className="profile-form">
              {/* Basic Information */}
              <div className="form-section">
                <h2 className="section-title">Basic Information</h2>
                <div className="form-content">
                  <div className="form-group">
                    <label htmlFor="age">Age <span className="required">*</span></label>
                    <input
                      type="number"
                      id="age"
                      name="age"
                      value={formData.age}
                      onChange={handleInputChange}
                      placeholder="Enter your age"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Gender <span className="required">*</span></label>
                    <div className="radio-group">
                      <label className="radio-label">
                        <input
                          type="radio"
                          name="gender"
                          value="Male"
                          checked={formData.gender === 'Male'}
                          onChange={handleInputChange}
                          required
                        />
                        <span>Male</span>
                      </label>
                      <label className="radio-label">
                        <input
                          type="radio"
                          name="gender"
                          value="Female"
                          checked={formData.gender === 'Female'}
                          onChange={handleInputChange}
                        />
                        <span>Female</span>
                      </label>
                      <label className="radio-label">
                        <input
                          type="radio"
                          name="gender"
                          value="Other"
                          checked={formData.gender === 'Other'}
                          onChange={handleInputChange}
                        />
                        <span>Other</span>
                      </label>
                      <label className="radio-label">
                        <input
                          type="radio"
                          name="gender"
                          value="Prefer not to say"
                          checked={formData.gender === 'Prefer not to say'}
                          onChange={handleInputChange}
                        />
                        <span>Prefer not to say</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Smoking History */}
              <div className="form-section">
                <h2 className="section-title">Smoking History</h2>
                <div className="form-content">
                  <div className="form-group">
                    <label>Smoking Status <span className="required">*</span></label>
                    <div className="radio-group">
                      <label className="radio-label">
                        <input
                          type="radio"
                          name="smokingStatus"
                          value="Current smoker"
                          checked={formData.smokingStatus === 'Current smoker'}
                          onChange={handleInputChange}
                          required
                        />
                        <span>Current smoker</span>
                      </label>
                      <label className="radio-label">
                        <input
                          type="radio"
                          name="smokingStatus"
                          value="Former smoker"
                          checked={formData.smokingStatus === 'Former smoker'}
                          onChange={handleInputChange}
                        />
                        <span>Former smoker</span>
                      </label>
                      <label className="radio-label">
                        <input
                          type="radio"
                          name="smokingStatus"
                          value="Non-smoker"
                          checked={formData.smokingStatus === 'Non-smoker'}
                          onChange={handleInputChange}
                        />
                        <span>Non-smoker</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Current Symptoms */}
              <div className="form-section">
                <h2 className="section-title">Current Symptoms</h2>
                <div className="form-content">
                  <div className="form-group">
                    <label>Select all that apply</label>
                    <div className="checkbox-group">
                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          value="Cough >2 weeks"
                          checked={formData.symptoms.includes('Cough >2 weeks')}
                          onChange={(e) => handleCheckboxChange(e, 'symptoms')}
                        />
                        <span>Cough &gt;2 weeks</span>
                      </label>
                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          value="Fever"
                          checked={formData.symptoms.includes('Fever')}
                          onChange={(e) => handleCheckboxChange(e, 'symptoms')}
                        />
                        <span>Fever</span>
                      </label>
                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          value="Weight loss"
                          checked={formData.symptoms.includes('Weight loss')}
                          onChange={(e) => handleCheckboxChange(e, 'symptoms')}
                        />
                        <span>Weight loss</span>
                      </label>
                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          value="Chest pain"
                          checked={formData.symptoms.includes('Chest pain')}
                          onChange={(e) => handleCheckboxChange(e, 'symptoms')}
                        />
                        <span>Chest pain</span>
                      </label>
                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          value="Shortness of breath"
                          checked={formData.symptoms.includes('Shortness of breath')}
                          onChange={(e) => handleCheckboxChange(e, 'symptoms')}
                        />
                        <span>Shortness of breath</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Medical History */}
              <div className="form-section">
                <h2 className="section-title">Medical History</h2>
                <div className="form-content">
                  <div className="form-group">
                    <label>Pre-existing conditions</label>
                    <div className="checkbox-group">
                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          value="Diabetes"
                          checked={formData.medicalConditions.includes('Diabetes')}
                          onChange={(e) => handleCheckboxChange(e, 'medicalConditions')}
                        />
                        <span>Diabetes</span>
                      </label>
                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          value="HIV"
                          checked={formData.medicalConditions.includes('HIV')}
                          onChange={(e) => handleCheckboxChange(e, 'medicalConditions')}
                        />
                        <span>HIV</span>
                      </label>
                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          value="Asthma"
                          checked={formData.medicalConditions.includes('Asthma')}
                          onChange={(e) => handleCheckboxChange(e, 'medicalConditions')}
                        />
                        <span>Asthma</span>
                      </label>
                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          value="Heart disease"
                          checked={formData.medicalConditions.includes('Heart disease')}
                          onChange={(e) => handleCheckboxChange(e, 'medicalConditions')}
                        />
                        <span>Heart disease</span>
                      </label>
                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          value="None"
                          checked={formData.medicalConditions.includes('None')}
                          onChange={(e) => handleCheckboxChange(e, 'medicalConditions')}
                        />
                        <span>None</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Allergies & Medications */}
              <div className="form-section">
                <h2 className="section-title">Allergies & Medications</h2>
                <div className="form-content">
                  <div className="form-group">
                    <label htmlFor="allergiesMedications">List any allergies or current medications</label>
                    <textarea
                      id="allergiesMedications"
                      name="allergiesMedications"
                      value={formData.allergiesMedications}
                      onChange={handleInputChange}
                      placeholder="e.g., Penicillin allergy, currently taking aspirin..."
                      rows="5"
                    />
                  </div>
                </div>
              </div>

              {/* Upload Medical Imaging */}
              <div className="form-section">
                <h2 className="section-title">Upload Medical Imaging</h2>
                <div className="form-content">
                  <div className="form-group">
                    <label htmlFor="xray">Upload Chest X-ray <span className="required">*</span></label>
                    <div className="file-upload-wrapper">
                      <input
                        type="file"
                        id="xray"
                        name="xray"
                        accept="image/*"
                        onChange={handleFileChange}
                        required
                      />
                      <div className="file-upload-display">
                        <span className="file-name">
                          {formData.xrayFile ? formData.xrayFile.name : 'No file chosen'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="form-actions">
                <button type="submit" className="submit-btn">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                  Upload and Analyze
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
};

export default PatientProfile;
