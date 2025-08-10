import React, { useState, useEffect } from 'react';
import axios from 'axios';

function MedicalRecords() {
  const [medicalRecords, setMedicalRecords] = useState([]);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [alert, setAlert] = useState(null);
  const [formData, setFormData] = useState({
    patient_id: '',
    doctor_id: '',
    diagnosis: '',
    prescription: '',
    notes: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [recordsRes, patientsRes, doctorsRes] = await Promise.all([
        axios.get('/api/medical-records'),
        axios.get('/api/patients'),
        axios.get('/api/doctors')
      ]);
      
      setMedicalRecords(recordsRes.data);
      setPatients(patientsRes.data);
      setDoctors(doctorsRes.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/medical-records', formData);
      setAlert({ type: 'success', message: 'Medical record added successfully!' });
      setFormData({ patient_id: '', doctor_id: '', diagnosis: '', prescription: '', notes: '' });
      setShowForm(false);
      fetchData();
    } catch (error) {
      setAlert({ type: 'error', message: 'Error adding medical record. Please try again.' });
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (loading) {
    return <div className="loading">Loading medical records...</div>;
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>📋 Medical Records Management</h2>
        <button className="btn" onClick={() => setShowForm(!showForm)}>
          {showForm ? '❌ Cancel' : '➕ Add Medical Record'}
        </button>
      </div>

      {alert && (
        <div className={`alert ${alert.type}`}>
          {alert.message}
        </div>
      )}

      {showForm && (
        <div style={{ 
          background: '#f8f9fa', 
          padding: '20px', 
          borderRadius: '10px', 
          marginBottom: '20px' 
        }}>
          <h3>Add New Medical Record</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label>Patient *</label>
                <select
                  name="patient_id"
                  value={formData.patient_id}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Patient</option>
                  {patients.map((patient) => (
                    <option key={patient.id} value={patient.id}>
                      {patient.name} (ID: {patient.id})
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label>Doctor *</label>
                <select
                  name="doctor_id"
                  value={formData.doctor_id}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Doctor</option>
                  {doctors.map((doctor) => (
                    <option key={doctor.id} value={doctor.id}>
                      {doctor.name} - {doctor.specialization || 'General'}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label>Diagnosis *</label>
                <textarea
                  name="diagnosis"
                  value={formData.diagnosis}
                  onChange={handleInputChange}
                  rows="3"
                  placeholder="Enter the diagnosis..."
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Prescription</label>
                <textarea
                  name="prescription"
                  value={formData.prescription}
                  onChange={handleInputChange}
                  rows="3"
                  placeholder="Enter prescribed medications and treatments..."
                />
              </div>
              
              <div className="form-group">
                <label>Additional Notes</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  rows="3"
                  placeholder="Any additional notes or observations..."
                />
              </div>
            </div>
            
            <button type="submit" className="btn">
              💾 Save Medical Record
            </button>
          </form>
        </div>
      )}

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Patient</th>
              <th>Doctor</th>
              <th>Diagnosis</th>
              <th>Prescription</th>
              <th>Notes</th>
              <th>Record Date</th>
            </tr>
          </thead>
          <tbody>
            {medicalRecords.map((record) => (
              <tr key={record.id}>
                <td>{record.id}</td>
                <td>{record.patient_name}</td>
                <td>{record.doctor_name}</td>
                <td>
                  <div style={{ maxWidth: '200px', wordWrap: 'break-word' }}>
                    {record.diagnosis}
                  </div>
                </td>
                <td>
                  <div style={{ maxWidth: '200px', wordWrap: 'break-word' }}>
                    {record.prescription || '-'}
                  </div>
                </td>
                <td>
                  <div style={{ maxWidth: '200px', wordWrap: 'break-word' }}>
                    {record.notes || '-'}
                  </div>
                </td>
                <td>{new Date(record.record_date).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {medicalRecords.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px', color: '#7f8c8d' }}>
          No medical records found. Add your first medical record using the button above.
        </div>
      )}
    </div>
  );
}

export default MedicalRecords;
