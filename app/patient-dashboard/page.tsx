"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import PatientDashboard from "../components/PatientDashboard";

interface Doctor {
  id: number;
  name: string;
  specialty: string;
}

interface Appointment {
  id: number;
  patient: string;
  doctor: any; // could be string or object (backend dependent)
  date: string;
  status: string;
}

interface PatientData {
  name: string;
  email: string;
  phone: string;
}

export default function PatientDashboardPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
const patientData = { name: 'John Doe', email: 'john.doe@example.com', phone: '+1-555-0123' };
  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("authToken");
      if (!token) {
        setError("You must be logged in to view the dashboard.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);

        // Fetch doctors
        const doctorsRes = await axios.get("http://localhost:3000/doctors", {
          headers: { Authorization: `Bearer ${token}` },
        });

        // Fetch appointments
        const appointmentsRes = await axios.get("http://localhost:3000/appointments", {
          headers: { Authorization: `Bearer ${token}` },
        });

        

        setDoctors(doctorsRes.data);
        setAppointments(appointmentsRes.data);
      } catch (err) {
        console.error("Dashboard fetch error:", err);
        setError("Failed to load data.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <p className="text-center py-8">Loading dashboard...</p>;
  }

  if (error) {
    return <p className="text-center text-red-600 py-8">{error}</p>;
  }

  return (
    <PatientDashboard
      patientData={patientData}
      doctors={doctors}
      appointments={appointments}
    />
  );
}

