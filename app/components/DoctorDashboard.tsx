"use client";

import { useState } from "react";
import axios from "axios";

interface DoctorData {
  name: string;
  email: string;
  phone: string;
  specialty: string;
  licenseNumber: string;
}

interface Patient {
  id: number;
  fullName: string;
  email: string;
}

interface Doctor {
  id: number;
  fullName: string;
  specialization: string;
}

type AppointmentStatus = "Confirmed" | "Pending" | "Cancelled" | "Completed";

interface Appointment {
  id: number;
  patient: Patient;
  patientId: number;
  doctor: Doctor;
  doctorId: number;
  date: string;
  time: string;
  status: AppointmentStatus | string;
}

interface DoctorDashboardProps {
  doctorData: DoctorData;
  appointments: Appointment[];
}

export default function DoctorDashboard({
  doctorData,
  appointments: initialAppointments,
}: DoctorDashboardProps) {
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
  const [filterStatus, setFilterStatus] = useState("All");

  // ✅ Confirm appointment
  const handleConfirm = async (appointmentId: number) => {
    const token = localStorage.getItem("authToken");
    if (!token) {
      alert("You must be logged in to confirm.");
      return;
    }

    try {
      await axios.patch(
        `http://localhost:3000/appointments/${appointmentId}`,
        { status: "confirmed" },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setAppointments((prev) =>
        prev.map((app) =>
          app.id === appointmentId ? { ...app, status: "confirmed" } : app
        )
      );
    } catch (error) {
      console.error("Error confirming appointment:", error);
      alert("Failed to confirm appointment.");
    }
  };

  // ✅ Reject appointment (delete)
  const handleReject = async (appointmentId: number) => {
    const token = localStorage.getItem("authToken");
    if (!token) {
      alert("You must be logged in to reject.");
      return;
    }

    try {
      await axios.delete(`http://localhost:3000/appointments/${appointmentId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setAppointments((prev) => prev.filter((app) => app.id !== appointmentId));
    } catch (error) {
      console.error("Error rejecting appointment:", error);
      alert("Failed to reject appointment.");
    }
  };

  const filteredAppointments =
    filterStatus === "All"
      ? appointments
      : appointments.filter(
          (app) => app.status.toLowerCase() === filterStatus.toLowerCase()
        );

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = {
      year: "numeric",
      month: "long",
      day: "numeric",
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "confirmed":
        return "bg-blue-100 text-blue-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      case "completed":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const formatStatus = (status: string) =>
    status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Doctor Dashboard</h1>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-gray-600">
                Welcome,{" "}
                <span className="font-semibold text-blue-600">
                  {doctorData.name}
                </span>
              </p>
              <p className="text-gray-500 text-sm">
                {doctorData.specialty} • License: {doctorData.licenseNumber}
              </p>
              <p className="text-gray-500 text-sm">
                {doctorData.email} • {doctorData.phone}
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                {
                  appointments.filter(
                    (a) =>
                      a.status.toLowerCase() === "confirmed" ||
                      a.status.toLowerCase() === "pending"
                  ).length
                }{" "}
                Upcoming Appointments
              </span>
            </div>
          </div>
        </div>

        {/* Appointments Section */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-800">
              Appointment Schedule
            </h2>
            <div className="mt-4 md:mt-0">
              <select
                className="p-2 border border-gray-300 rounded-md"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="All">All Appointments</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Pending">Pending</option>
                <option value="Cancelled">Cancelled</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          {filteredAppointments.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>No appointments found.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Patient
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date & Time
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredAppointments.map((appointment) => (
                    <tr key={appointment.id}>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          {appointment.patient.fullName}
                        </div>
                        <div className="text-sm text-gray-500">
                          ID: {appointment.patient.id}
                        </div>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {formatDate(appointment.date)}
                        </div>
                        <div className="text-sm text-gray-500">
                          {appointment.time}
                        </div>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(
                            appointment.status
                          )}`}
                        >
                          {formatStatus(appointment.status)}
                        </span>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          {appointment.status.toLowerCase() === "pending" && (
                            <>
                              <button
                                onClick={() => handleConfirm(appointment.id)}
                                className="text-green-600 hover:text-green-900"
                              >
                                Confirm
                              </button>
                              <button
                                onClick={() => handleReject(appointment.id)}
                                className="text-red-600 hover:text-red-900"
                              >
                                Reject
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
