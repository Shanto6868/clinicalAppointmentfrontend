import Header from './Header';
import Footer from './Footer';
import BackButton from './BackButton';
import Link from 'next/link';
import axios from 'axios';
import { useEffect, useState } from 'react';

interface Doctor {
  id: number | string;
  name?: string;
  fullName?: string;
  specialty?: string;
}

interface Appointment {
  id: number | string;
  patient: string;
  doctor: string | Doctor; // can be string or object
  date: string;
  status: string;
}

interface PatientDashboardProps {
  patientData?: {
    name: string;
    email: string;
    phone: string;
  };
  doctors: Doctor[];
  appointments: Appointment[];
}

export default function PatientDashboard({ 
  patientData, 
  doctors = [], 
  appointments = [] 
}: PatientDashboardProps) {

   const [patientMeData, setPatienMetData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
  const patientName = patientData?.name || 'Patient';
  const [localAppointments, setLocalAppointments] = useState(appointments);

   useEffect(() => {
    // ✅ Read JWT token from localStorage
    const token = localStorage.getItem("authToken");

    if (!token) {
      setError("No token found. Please log in.");
      setLoading(false);
      return;
    }

    axios
      .get("http://localhost:3000/patients/profile/me", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setPatienMetData(res.data))
      .catch((err) => {
        console.error("Error fetching profile:", err.response || err);
        if (err.response?.status === 401) {
          setError("Unauthorized. Please log in again.");
        } else {
          setError(
            err.response?.data?.message || "Failed to fetch profile information."
          );
        }
      })
      .finally(() => setLoading(false));
  }, []);
  // helper to format doctor in appointments
  const renderDoctorName = (doctor: string | Doctor) => {
    if (typeof doctor === "string") return doctor;
    return doctor.fullName || doctor.name || doctor.id;
  };



   const handleDelete = async (appointmentId: number | string) => {
    const token = localStorage.getItem("authToken");
    if (!token) {
      alert("You must be logged in to delete an appointment.");
      return;
    }

    try {
      await axios.delete(`http://localhost:3000/appointments/${appointmentId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      // remove from UI
      setLocalAppointments(prev => prev.filter(app => app.id !== appointmentId));
      alert("Appointment deleted successfully!");
    } catch (error) {
      console.error("Delete failed:", error);
      alert("Failed to delete appointment.");
    }
  };


  

  return (
    <>
      <Header />
      
      <main className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4 max-w-7xl">
          <BackButton />
          
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome, {patientMeData?.fullName}!</h1>
          <p className="text-gray-600 mb-8">Manage your health appointments and medical records</p>
          
          {/* Patient Info Card */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-xl font-semibold mb-4">Your Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-gray-600">Email: {patientMeData?.email || 'Not provided'}</p>
                <p className="text-gray-600">Phone: {patientMeData?.phone || 'Not provided'}</p>
              </div>
              <div className="flex items-center justify-end">
                <Link href="/patient" className="btn btn-primary">
                  View Profile
                </Link>
              </div>
            </div>
          </div>

          {/* Appointments Section */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Your Appointments</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {appointments.map(appointment => (
                <div key={appointment.id} className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="font-semibold text-lg mb-2">Appointment #{appointment.id}</h3>
                  <p className="text-gray-600">Doctor: {renderDoctorName(appointment.doctor)}</p>
                  <p className="text-gray-600">Date: {appointment.date}</p>
                  <p className="text-gray-600">Status: {appointment.status}</p>
                  {/* <Link 
                    href={`/appointments/${appointment.id}`}
                    className="inline-block mt-4 text-blue-600 hover:text-blue-800"
                  >
                    View Details →
                  </Link>  */}
                   <button
                      onClick={() => handleDelete(appointment.id)}
                      className="text-red-600 hover:text-red-800 font-medium"
                    >
                      Delete
                    </button>
                </div>
              ))}
            </div>
          </div>

          {/* Doctors Section */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Available Doctors</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {doctors.map(doctor => (
                <div key={doctor.id} className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="font-semibold text-lg mb-2">{doctor.fullName || doctor.name}</h3>
                  {doctor.specialization && (
                    <p className="text-gray-600">Specialty: {doctor?.specialization}</p>
                  )}
                  <div className="mt-4 space-x-2">
                    {/* <Link 
                      href={`/doctors/${doctor.id}`}
                      className="text-blue-600 hover:text-blue-800 mr-4"
                    >
                      View Profile →
                    </Link> */}
                    <Link 
                      href={`/appointment-booking?doctor=${doctor.id}`}
                      className="text-green-600 hover:text-green-800"
                    >
                      Book Appointment →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link href="/appointment-booking" className="btn btn-primary text-center">
                Book New Appointment
              </Link>
              <Link href="/medical-records" className="btn btn-secondary text-center">
                View Medical Records
              </Link>
              <Link href="/prescriptions" className="btn btn-accent text-center">
                View Prescriptions
              </Link>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </>
  );
}
