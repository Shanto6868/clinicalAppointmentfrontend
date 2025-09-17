"use client";

import { useState, useEffect } from "react";
import axios from "axios";

interface Doctor {
  id: string;
  name: string;
  specialty: string;
}

export default function AppointmentBooking() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;

    const token = localStorage.getItem("authToken"); // ✅ fixed

    console.log("Loaded access_token:", token);

    if (!token) {
      setError("You must be logged in to see doctors.");
      return;
    }

    axios
      .get("http://localhost:3000/doctors", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setDoctors(res.data))
      .catch((err) => {
        console.error("Doctor fetch failed:", err);
        if (err.response?.status === 401) {
          setError("Session expired. Please log in again.");
        } else {
          setError("Failed to load doctors.");
        }
      });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!selectedDoctor || !date || !time) {
      setError("Please select a doctor, date, and time.");
      return;
    }

    const token = localStorage.getItem("token"); // ✅ fixed
    if (!token) {
      setError("You must be logged in to book an appointment.");
      return;
    }

    setLoading(true);

    try {
      await axios.post(
        "http://localhost:3000/appointments",
        { doctorId: Number(selectedDoctor), date, time },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSuccess("Appointment booked successfully!");
      setSelectedDoctor("");
      setDate("");
      setTime("");
    } catch (err) {
      console.error("Booking error:", err);
      setError("Failed to book appointment. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-6">
      <h1 className="text-2xl font-bold mb-4">Book an Appointment</h1>

      {error && <p className="text-red-600 mb-4">{error}</p>}
      {success && <p className="text-green-600 mb-4">{success}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-gray-700 font-semibold mb-1">Doctor</label>
          <select
            className="w-full border rounded-md p-2"
            value={selectedDoctor}
            onChange={(e) => setSelectedDoctor(e.target.value)}
          >
            <option value="">Select a doctor</option>
            {doctors.map((doc) => (
              <option key={doc.id} value={doc.id}>
                {doc.fullName} - {doc.specialization}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-1">Date</label>
          <input
            type="date"
            className="w-full border rounded-md p-2"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            min={new Date().toISOString().split("T")[0]}
          />
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-1">Time</label>
          <input
            type="time"
            className="w-full border rounded-md p-2"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700"
          disabled={loading}
        >
          {loading ? "Booking..." : "Book Appointment"}
        </button>
      </form>
    </div>
  );
}
