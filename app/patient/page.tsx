"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface PatientData {
  name: string;
  email: string;
  phone: string;
  gender?: string;
  age?: number;
  address?: string;
  photo?: string;
}

export default function PatientProfilePage() {
  const [patientData, setPatientData] = useState<PatientData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const router = useRouter()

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
      .then((res) => setPatientData(res.data))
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

  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-3xl bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Your Profile</h1>

        {loading ? (
          <p className="text-gray-500">Loading profile...</p>
        ) : error ? (
          <p className="text-red-600">{error}</p>
        ) : (
          < div className="p-4">
            <div className="flex flex-col items-center mb-6">
              {patientData?.photo ? (
                <img
                  src={patientData.photo}
                  alt="Profile"
                  className="w-32 h-32 rounded-full object-cover mb-4"
                />
              ) : (
                <div className="w-32 h-32 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 mb-4">
                  No Photo
                </div>
              )}
              <h2 className="text-xl font-semibold">{patientData?.fullName}</h2>
              <p className="text-gray-600">{patientData?.email}</p>
            </div>

            <div className="space-y-3 text-gray-700">
              <p>
                <span className="font-semibold">Phone:</span>{" "}
                {patientData?.phone || "Not provided"}
              </p>
              <p>
                <span className="font-semibold">Gender:</span>{" "}
                {patientData?.gender || "Not provided"}
              </p>
              <p>
                <span className="font-semibold">Age:</span>{" "}
                {patientData?.age || "Not provided"}
              </p>
              <p>
                <span className="font-semibold">Address:</span>{" "}
                {patientData?.address || "Not provided"}
              </p>
            </div>

            <div className=" flex justify-between">
              <button
                onClick={() => router.back()}
                className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
              >
                ← Back to Dashboard
              </button>
              {/* <Link
                href="/patient/profile/edit"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Edit Profile
              </Link> */}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
