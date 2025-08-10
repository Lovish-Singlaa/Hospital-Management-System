# 🏥 Healthcare Management System

A modern, responsive healthcare management system built with React, Vite, Express, and SQLite. This application provides a comprehensive solution for managing patients, doctors, appointments, and medical records.

## ✨ Features

- **Dashboard Overview**: Real-time statistics and system overview
- **Patient Management**: Add, view, and manage patient information
- **Doctor Management**: Register doctors with specializations
- **Appointment Scheduling**: Schedule and manage appointments
- **Medical Records**: Create and maintain patient medical records
- **Modern UI**: Beautiful, responsive design with glassmorphism effects
- **SQL Database**: SQLite backend with proper relationships

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite
- **Backend**: Express.js, SQLite3
- **Styling**: CSS3 with modern design patterns
- **HTTP Client**: Axios
- **Database**: SQLite with proper foreign key relationships

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone or download the project files**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the backend server**
   ```bash
   npm run server
   ```
   The server will start on `http://localhost:5000`

4. **Start the frontend development server**
   ```bash
   npm run dev
   ```
   The application will open on `http://localhost:3000`

## 📊 Database Schema

The system uses SQLite with the following tables:

### Patients Table
- `id` (Primary Key)
- `name` (Required)
- `email` (Unique)
- `phone`
- `date_of_birth`
- `address`
- `created_at`

### Doctors Table
- `id` (Primary Key)
- `name` (Required)
- `specialization`
- `email` (Unique)
- `phone`
- `created_at`

### Appointments Table
- `id` (Primary Key)
- `patient_id` (Foreign Key)
- `doctor_id` (Foreign Key)
- `appointment_date`
- `appointment_time`
- `status`
- `notes`
- `created_at`

### Medical Records Table
- `id` (Primary Key)
- `patient_id` (Foreign Key)
- `doctor_id` (Foreign Key)
- `diagnosis`
- `prescription`
- `notes`
- `record_date`

## 🎯 Usage

### Dashboard
- View system statistics
- Quick overview of patients, doctors, appointments, and medical records

### Patients
- Add new patients with contact information
- View all registered patients
- Track patient details and registration dates

### Doctors
- Register new doctors with specializations
- View all doctors and their specializations
- Manage doctor contact information

### Appointments
- Schedule appointments between patients and doctors
- Set appointment dates and times
- Add notes for appointments
- View all scheduled appointments

### Medical Records
- Create medical records for patients
- Record diagnoses, prescriptions, and notes
- Link records to specific doctors
- Maintain patient medical history

## 🎨 Design Features

- **Glassmorphism UI**: Modern glass-like effects with backdrop blur
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Gradient Backgrounds**: Beautiful color gradients throughout the interface
- **Hover Effects**: Interactive elements with smooth transitions
- **Status Indicators**: Color-coded status badges for appointments
- **Form Validation**: Client-side validation for required fields

## 🔧 API Endpoints

### Patients
- `GET /api/patients` - Get all patients
- `POST /api/patients` - Add new patient

### Doctors
- `GET /api/doctors` - Get all doctors
- `POST /api/doctors` - Add new doctor

### Appointments
- `GET /api/appointments` - Get all appointments
- `POST /api/appointments` - Schedule new appointment

### Medical Records
- `GET /api/medical-records` - Get all medical records
- `POST /api/medical-records` - Add new medical record

### Dashboard
- `GET /api/dashboard` - Get system statistics

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 🔒 Security Notes

This is a demo application. For production use, consider:
- Adding authentication and authorization
- Implementing input validation and sanitization
- Using environment variables for sensitive data
- Adding rate limiting
- Implementing proper error handling

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to contribute to this project by:
- Reporting bugs
- Suggesting new features
- Submitting pull requests

---

**Enjoy managing your healthcare system! 🏥✨**
