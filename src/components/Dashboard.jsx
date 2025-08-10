import React from 'react';

function Dashboard({ stats }) {
  return (
    <div>
      <h2>📊 Dashboard Overview</h2>
      
      <div className="dashboard">
        <div className="stat-card">
          <h3>{stats.patients || 0}</h3>
          <p>Total Patients</p>
        </div>
        
        <div className="stat-card">
          <h3>{stats.doctors || 0}</h3>
          <p>Total Doctors</p>
        </div>
        
        <div className="stat-card">
          <h3>{stats.appointments || 0}</h3>
          <p>Total Appointments</p>
        </div>
        
        <div className="stat-card">
          <h3>{stats.medicalRecords || 0}</h3>
          <p>Medical Records</p>
        </div>
      </div>

      <div style={{ marginTop: '30px' }}>
        <h3>🚀 Quick Actions</h3>
        <p style={{ color: '#7f8c8d', marginTop: '10px' }}>
          Use the navigation buttons above to manage patients, doctors, appointments, and medical records.
          The system provides a comprehensive healthcare management solution with SQL database backend.
        </p>
        
        <div style={{ 
          background: 'linear-gradient(45deg, #e3f2fd, #bbdefb)', 
          padding: '20px', 
          borderRadius: '10px', 
          marginTop: '20px' 
        }}>
          <h4 style={{ color: '#1976d2', marginBottom: '10px' }}>💡 Features Available:</h4>
          <ul style={{ color: '#1976d2', lineHeight: '1.6' }}>
            <li>Add and manage patient information</li>
            <li>Register and track doctors with specializations</li>
            <li>Schedule and manage appointments</li>
            <li>Create and maintain medical records</li>
            <li>View real-time statistics and overview</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
