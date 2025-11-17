// const API_BASE = '/api';

// const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// let mockDatabase = {
//   doctors: [
//     {
//       id: "d1",
//       name: "Dr. Anoop Misra",
//       specialty: "Endocrinology / Diabetology",
//       hospital: "Arogya Multispeciality, Delhi",
//       experience: 40,
//       fees: 2800,
//       rating: 4.8,
//       reviews: 1240,
//       photo: "https://cdn-icons-png.flaticon.com/512/2922/2922510.png",
//       nextAvailable: ["2025-10-24 09:30", "2025-10-24 11:00", "2025-10-25 14:00"],
//       languages: ["English", "Hindi"],
//       qualifications: ["MD, DM (Endocrinology)", "MBBS"]
//     },
//     {
//       id: "d2",
//       name: "Dr. Ajay Kaul",
//       specialty: "Cardiac Sciences",
//       hospital: "Arogya Heart Institute, Gurgaon",
//       experience: 38,
//       fees: 1600,
//       rating: 4.7,
//       reviews: 980,
//       photo: "https://cdn-icons-png.flaticon.com/512/2922/2922512.png",
//       nextAvailable: ["2025-10-23 16:00", "2025-10-24 10:00"],
//       languages: ["English", "Hindi", "Punjabi"],
//       qualifications: ["MBBS, MS", "MCh (Cardiac Surgery)"]
//     },
//     {
//       id: "d3",
//       name: "Dr. Neha Sharma",
//       specialty: "Neurology",
//       hospital: "Arogya Neuro Centre, Mumbai",
//       experience: 22,
//       fees: 2000,
//       rating: 4.6,
//       reviews: 520,
//       photo: "https://cdn-icons-png.flaticon.com/512/2922/2922520.png",
//       nextAvailable: ["2025-10-26 09:00", "2025-10-26 13:30", "2025-10-27 16:00"],
//       languages: ["English", "Hindi", "Marathi"],
//       qualifications: ["DM (Neurology)", "MD", "MBBS"]
//     },
//     {
//       id: "d4",
//       name: "Dr. Rakesh Kumar",
//       specialty: "Orthopedics",
//       hospital: "Arogya Orthopedic, Bangalore",
//       experience: 28,
//       fees: 1800,
//       rating: 4.5,
//       reviews: 410,
//       photo: "https://cdn-icons-png.flaticon.com/512/2922/2922525.png",
//       nextAvailable: ["2025-10-24 09:30", "2025-10-24 15:00"],
//       languages: ["English", "Hindi", "Kannada"],
//       qualifications: ["MS (Orthopedics)", "MBBS"]
//     },
//     {
//       id: "d5",
//       name: "Dr. Meera Joshi",
//       specialty: "Pediatrics",
//       hospital: "Arogya Children's, Chennai",
//       experience: 15,
//       fees: 900,
//       rating: 4.9,
//       reviews: 760,
//       photo: "https://cdn-icons-png.flaticon.com/512/2922/2922518.png",
//       nextAvailable: ["2025-10-23 10:00", "2025-10-23 10:30", "2025-10-24 09:00"],
//       languages: ["English", "Hindi", "Tamil"],
//       qualifications: ["MD (Pediatrics)", "MBBS"]
//     }
//   ],
//   appointments: [],
//   checkups: [],
//   reports: [],
//   patients: []
// };

// export const ClinicAPI = {
//   async getDoctors(filters = {}) {
//     await delay(500);
//     let doctors = [...mockDatabase.doctors];
    
//     if (filters.specialty && filters.specialty !== 'all') {
//       doctors = doctors.filter(d => 
//         d.specialty.toLowerCase().includes(filters.specialty.toLowerCase())
//       );
//     }
    
//     if (filters.location && filters.location !== 'all') {
//       doctors = doctors.filter(d => 
//         d.hospital.toLowerCase().includes(filters.location.toLowerCase())
//       );
//     }
    
//     return { success: true, data: doctors };
//   },

//   async getDoctorById(id) {
//     await delay(300);
//     const doctor = mockDatabase.doctors.find(d => d.id === id);
//     return { success: !!doctor, data: doctor };
//   },

//   async bookAppointment(appointmentData) {
//     await delay(800);
//     const appointment = {
//       id: 'apt_' + Date.now(),
//       ...appointmentData,
//       status: 'confirmed',
//       createdAt: new Date().toISOString(),
//       bookingId: 'B' + Math.random().toString(36).substr(2, 9).toUpperCase()
//     };
    
//     mockDatabase.appointments.push(appointment);
//     return { success: true, data: appointment };
//   },

//   async getAppointments(patientId) {
//     await delay(400);
//     const appointments = mockDatabase.appointments.filter(apt => 
//       apt.patientInfo.phone === patientId
//     );
//     return { success: true, data: appointments };
//   },

//   async getCheckups() {
//     await delay(400);
//     return { success: true, data: mockDatabase.checkups };
//   },

//   async createCheckup(checkupData) {
//     await delay(500);
//     const checkup = {
//       id: 'chk_' + Date.now(),
//       ...checkupData,
//       createdAt: new Date().toISOString()
//     };
    
//     mockDatabase.checkups.push(checkup);
//     return { success: true, data: checkup };
//   },

//   async updateCheckup(id, updates) {
//     await delay(400);
//     const index = mockDatabase.checkups.findIndex(c => c.id === id);
//     if (index !== -1) {
//       mockDatabase.checkups[index] = { ...mockDatabase.checkups[index], ...updates };
//       return { success: true, data: mockDatabase.checkups[index] };
//     }
//     return { success: false, error: 'Checkup not found' };
//   },

//   async deleteCheckup(id) {
//     await delay(300);
//     const index = mockDatabase.checkups.findIndex(c => c.id === id);
//     if (index !== -1) {
//       mockDatabase.checkups.splice(index, 1);
//       return { success: true };
//     }
//     return { success: false, error: 'Checkup not found' };
//   },

//   async uploadReport(reportData) {
//     await delay(1000);
//     const report = {
//       id: 'rep_' + Date.now(),
//       ...reportData,
//       uploadedAt: new Date().toISOString()
//     };
    
//     mockDatabase.reports.push(report);
//     return { success: true, data: report };
//   },

//   async getReports() {
//     await delay(500);
//     return { success: true, data: mockDatabase.reports };
//   },

//   async deleteReport(id) {
//     await delay(300);
//     const index = mockDatabase.reports.findIndex(r => r.id === id);
//     if (index !== -1) {
//       mockDatabase.reports.splice(index, 1);
//       return { success: true };
//     }
//     return { success: false, error: 'Report not found' };
//   }
// };

// export const initializeMockData = () => {
//   const savedData = localStorage.getItem('clinic_mock_data');
//   if (savedData) {
//     const parsedData = JSON.parse(savedData);
//     mockDatabase.doctors = parsedData.doctors || mockDatabase.doctors;
//     mockDatabase.appointments = parsedData.appointments || mockDatabase.appointments;
//     mockDatabase.checkups = parsedData.checkups || mockDatabase.checkups;
//     mockDatabase.reports = parsedData.reports || mockDatabase.reports;
//     mockDatabase.patients = parsedData.patients || mockDatabase.patients;
//   }
  
//   setInterval(() => {
//     localStorage.setItem('clinic_mock_data', JSON.stringify(mockDatabase));
//   }, 5000);
// };