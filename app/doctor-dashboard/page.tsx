'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import DoctorDashboard from '../components/DoctorDashboard';

export default function DoctorDashboardPage() {
  // Hardcoded doctor data
  const doctorData = {
    name: 'Dr. Sarah Smith',
    email: 'sarah.smith@example.com',
    phone: '+1-555-0124',
    specialty: 'Cardiology',
    licenseNumber: 'MD-123456'
  };

  const [appointments, setAppointments] = useState<any[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAppointments = async () => {
      const token = localStorage.getItem('authToken'); // Get token from localStorage
      if (!token) {
        setError('Not authenticated. Please log in.');
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get('http://localhost:3000/appointments', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        // Optional: filter appointments for this doctor only
        const doctorAppointments = response.data

        setAppointments(doctorAppointments);
      } catch (err: any) {
        console.error(err);
        setError('Failed to fetch appointments.');
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  if (loading) return <div>Loading appointments...</div>;
  if (error) return <div className="text-red-600">{error}</div>;

  return <DoctorDashboard doctorData={doctorData} appointments={appointments} />;
}
