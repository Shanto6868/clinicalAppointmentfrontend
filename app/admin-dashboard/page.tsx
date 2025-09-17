'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import AdminDashboard from '../components/AdminDashboard';

export default function AdminDashboardPage() {
  const [adminData, setAdminData] = useState<any>(null);
  const [patients, setPatients] = useState<any[]>([]);
  const [doctors, setDoctors] = useState<any[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('authToken'); // your JWT token
      if (!token) {
        setError('Not authenticated. Please log in.');
        return;
      }

      try {
        const [adminRes, patientsRes, doctorsRes] = await Promise.all([
          // You can keep admin data hardcoded or fetch from API
          Promise.resolve({ data: { name: 'Admin User', email: 'admin@docbridge.com', phone: '+1-555-0000' } }),
          axios.get('http://localhost:3000/patients', {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get('http://localhost:3000/doctors', {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        setAdminData(adminRes.data);
        setPatients(patientsRes.data);
        setDoctors(doctorsRes.data);
      } catch (err: any) {
        console.error(err);
        setError('Failed to fetch data. Check your token or API.');
      }
    };

    fetchData();
  }, []);

  if (error) return <div className="text-red-600">{error}</div>;
  if (!adminData) return <div>Loading...</div>;

  return (
    <AdminDashboard
      adminData={adminData}
      patients={patients}
      doctors={doctors}
    />
  );
}
