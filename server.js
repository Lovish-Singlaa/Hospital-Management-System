import express from 'express';
import sqlite3 from 'sqlite3';
import cors from 'cors';

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Initialize SQLite database
const db = new sqlite3.Database('./healthcare.db', (err) => {
  if (err) {
    console.error('Error opening database:', err);
  } else {
    console.log('Connected to SQLite database');
    initializeDatabase();
  }
});

// Initialize database tables
function initializeDatabase() {
  db.serialize(() => {
    // Patients table
    db.run(`CREATE TABLE IF NOT EXISTS patients (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE,
      phone TEXT,
      date_of_birth TEXT,
      address TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`, (err) => {
      if (err) {
        console.error('Error creating patients table:', err);
      } else {
        console.log('Patients table created successfully');
      }
    });

    // Doctors table
    db.run(`CREATE TABLE IF NOT EXISTS doctors (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      specialization TEXT,
      email TEXT UNIQUE,
      phone TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`, (err) => {
      if (err) {
        console.error('Error creating doctors table:', err);
      } else {
        console.log('Doctors table created successfully');
      }
    });

    // Appointments table
    db.run(`CREATE TABLE IF NOT EXISTS appointments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      patient_id INTEGER,
      doctor_id INTEGER,
      appointment_date TEXT NOT NULL,
      appointment_time TEXT NOT NULL,
      status TEXT DEFAULT 'scheduled',
      notes TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (patient_id) REFERENCES patients (id),
      FOREIGN KEY (doctor_id) REFERENCES doctors (id)
    )`, (err) => {
      if (err) {
        console.error('Error creating appointments table:', err);
      } else {
        console.log('Appointments table created successfully');
      }
    });

    // Medical records table
    db.run(`CREATE TABLE IF NOT EXISTS medical_records (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      patient_id INTEGER,
      doctor_id INTEGER,
      diagnosis TEXT,
      prescription TEXT,
      notes TEXT,
      record_date DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (patient_id) REFERENCES patients (id),
      FOREIGN KEY (doctor_id) REFERENCES doctors (id)
    )`, (err) => {
      if (err) {
        console.error('Error creating medical_records table:', err);
      } else {
        console.log('Medical records table created successfully');
        // Insert sample data after all tables are created
        insertSampleData();
      }
    });
  });
}

function insertSampleData() {
  // Sample patients
  db.run(`INSERT OR IGNORE INTO patients (name, email, phone, date_of_birth, address) VALUES 
    ('John Doe', 'john@example.com', '555-0101', '1990-05-15', '123 Main St'),
    ('Jane Smith', 'jane@example.com', '555-0102', '1985-08-22', '456 Oak Ave'),
    ('Mike Johnson', 'mike@example.com', '555-0103', '1978-12-10', '789 Pine Rd')`, (err) => {
    if (err) {
      console.error('Error inserting sample patients:', err);
    } else {
      console.log('Sample patients inserted successfully');
    }
  });

  // Sample doctors
  db.run(`INSERT OR IGNORE INTO doctors (name, specialization, email, phone) VALUES 
    ('Dr. Sarah Wilson', 'Cardiology', 'sarah@hospital.com', '555-0201'),
    ('Dr. Robert Brown', 'Pediatrics', 'robert@hospital.com', '555-0202'),
    ('Dr. Emily Davis', 'Neurology', 'emily@hospital.com', '555-0203')`, (err) => {
    if (err) {
      console.error('Error inserting sample doctors:', err);
    } else {
      console.log('Sample doctors inserted successfully');
    }
  });
}

// API Routes

// Get all patients
app.get('/api/patients', (req, res) => {
  const query = 'SELECT * FROM patients ORDER BY created_at DESC';
  db.all(query, [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// Add new patient
app.post('/api/patients', (req, res) => {
  const { name, email, phone, date_of_birth, address } = req.body;
  const query = 'INSERT INTO patients (name, email, phone, date_of_birth, address) VALUES (?, ?, ?, ?, ?)';
  
  db.run(query, [name, email, phone, date_of_birth, address], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ id: this.lastID, message: 'Patient added successfully' });
  });
});

// Get all doctors
app.get('/api/doctors', (req, res) => {
  const query = 'SELECT * FROM doctors ORDER BY created_at DESC';
  db.all(query, [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// Add new doctor
app.post('/api/doctors', (req, res) => {
  const { name, specialization, email, phone } = req.body;
  const query = 'INSERT INTO doctors (name, specialization, email, phone) VALUES (?, ?, ?, ?)';
  
  db.run(query, [name, specialization, email, phone], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ id: this.lastID, message: 'Doctor added successfully' });
  });
});

// Get all appointments
app.get('/api/appointments', (req, res) => {
  const query = `
    SELECT 
      a.*,
      p.name as patient_name,
      d.name as doctor_name,
      d.specialization
    FROM appointments a
    JOIN patients p ON a.patient_id = p.id
    JOIN doctors d ON a.doctor_id = d.id
    ORDER BY a.appointment_date, a.appointment_time
  `;
  
  db.all(query, [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// Add new appointment
app.post('/api/appointments', (req, res) => {
  const { patient_id, doctor_id, appointment_date, appointment_time, notes } = req.body;
  const query = 'INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, notes) VALUES (?, ?, ?, ?, ?)';
  
  db.run(query, [patient_id, doctor_id, appointment_date, appointment_time, notes], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ id: this.lastID, message: 'Appointment scheduled successfully' });
  });
});

// Get medical records
app.get('/api/medical-records', (req, res) => {
  const query = `
    SELECT 
      mr.*,
      p.name as patient_name,
      d.name as doctor_name
    FROM medical_records mr
    JOIN patients p ON mr.patient_id = p.id
    JOIN doctors d ON mr.doctor_id = d.id
    ORDER BY mr.record_date DESC
  `;
  
  db.all(query, [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// Add medical record
app.post('/api/medical-records', (req, res) => {
  const { patient_id, doctor_id, diagnosis, prescription, notes } = req.body;
  const query = 'INSERT INTO medical_records (patient_id, doctor_id, diagnosis, prescription, notes) VALUES (?, ?, ?, ?, ?)';
  
  db.run(query, [patient_id, doctor_id, diagnosis, prescription, notes], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ id: this.lastID, message: 'Medical record added successfully' });
  });
});

// Dashboard statistics
app.get('/api/dashboard', (req, res) => {
  const stats = {};
  
  // Count patients
  db.get('SELECT COUNT(*) as count FROM patients', [], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    stats.patients = row.count;
    
    // Count doctors
    db.get('SELECT COUNT(*) as count FROM doctors', [], (err, row) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      stats.doctors = row.count;
      
      // Count appointments
      db.get('SELECT COUNT(*) as count FROM appointments', [], (err, row) => {
        if (err) {
          res.status(500).json({ error: err.message });
          return;
        }
        stats.appointments = row.count;
        
        // Count medical records
        db.get('SELECT COUNT(*) as count FROM medical_records', [], (err, row) => {
          if (err) {
            res.status(500).json({ error: err.message });
            return;
          }
          stats.medicalRecords = row.count;
          res.json(stats);
        });
      });
    });
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
