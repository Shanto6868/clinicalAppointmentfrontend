'use client';

import { useState } from 'react';
import axios from 'axios';

interface AdminData {
  name: string;
  email: string;
  phone: string;
}

interface Patient {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  status: 'Active' | 'Inactive';
}

interface Doctor {
  id: string;
  fullName: string;
  email: string;
  specialization: string;
  status: 'Active' | 'Pending' | 'Inactive';
}

interface AdminDashboardProps {
  adminData: AdminData;
  patients: Patient[];
  doctors: Doctor[];
}

export default function AdminDashboard({ 
  adminData, 
  patients: initialPatients, 
  doctors: initialDoctors 
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'patients' | 'doctors'>('patients');
  const [searchTerm, setSearchTerm] = useState('');
  const [patients, setPatients] = useState<Patient[]>(initialPatients);
  const [doctors, setDoctors] = useState<Doctor[]>(initialDoctors);

  const token = typeof window !== "undefined" ? localStorage.getItem("authToken") : null;

  // ✅ Delete patient
  const handleDeletePatient = async (id: string) => {
    try {
      await axios.delete(`http://localhost:3000/patients/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPatients(prev => prev.filter(patient => patient.id !== id));
    } catch (error) {
      console.error("Error deleting patient:", error);
      alert("Failed to delete patient.");
    }
  };

  // ✅ Delete doctor
  const handleDeleteDoctor = async (id: string) => {
    try {
      await axios.delete(`http://localhost:3000/doctors/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setDoctors(prev => prev.filter(doctor => doctor.id !== id));
    } catch (error) {
      console.error("Error deleting doctor:", error);
      alert("Failed to delete doctor.");
    }
  };

  const filteredPatients = patients.filter(patient =>
    patient.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredDoctors = doctors.filter(doctor =>
    doctor.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      case 'Inactive': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Admin Dashboard</h1>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-gray-600">Welcome, <span className="font-semibold text-blue-600">{adminData?.name}</span></p>
              <p className="text-gray-500 text-sm">{adminData.email} • {adminData.phone}</p>
            </div>
            <div className="mt-4 md:mt-0 flex space-x-2">
              <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                {patients.length} Patients
              </span>
              <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                {doctors.filter(d => d.status === 'Active').length} Active Doctors
              </span>
            </div>
          </div>
        </div>

        {/* Tabs and Search */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="flex border-b border-gray-200 mb-4 md:mb-0">
              <button
                className={`py-2 px-4 font-medium ${activeTab === 'patients' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500'}`}
                onClick={() => setActiveTab('patients')}
              >
                Patients ({patients.length})
              </button>
              <button
                className={`py-2 px-4 font-medium ${activeTab === 'doctors' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500'}`}
                onClick={() => setActiveTab('doctors')}
              >
                Doctors ({doctors.length})
              </button>
            </div>
            <div className="w-full md:w-64">
              <input
                type="text"
                placeholder={`Search ${activeTab}...`}
                className="w-full p-2 border border-gray-300 rounded-md"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-md p-6">
          {activeTab === 'patients' ? (
            <>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Patient Management</h2>
              {filteredPatients.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <p>No patients found.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Patient</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {filteredPatients.map((patient) => (
                        <tr key={patient.id}>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">{patient?.fullName}</div>
                            <div className="text-sm text-gray-500">ID: {patient.id}</div>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{patient.email}</div>
                            <div className="text-sm text-gray-500">{patient.phone}</div>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(patient.status)}`}>
                              {patient.status}
                            </span>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">
                            <button
                              onClick={() => handleDeletePatient(patient.id)}
                              className="text-red-600 hover:text-red-900"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          ) : (
            <>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Doctor Management</h2>
              {filteredDoctors.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <p>No doctors found.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Doctor</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Specialty</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {filteredDoctors.map((doctor) => (
                        <tr key={doctor.id}>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">{doctor?.fullName}</div>
                            <div className="text-sm text-gray-500">ID: {doctor.id}</div>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{doctor.specialization}</div>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{doctor.email}</div>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">
                            {doctor.status === 'Pending' && (
                              <>
                                <button className="text-green-600 hover:text-green-900 mr-3">Approve</button>
                                <button className="text-red-600 hover:text-red-900 mr-3">Reject</button>
                              </>
                            )}
                            <button
                              onClick={() => handleDeleteDoctor(doctor.id)}
                              className="text-red-600 hover:text-red-900"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
