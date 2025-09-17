'use client';

import { useRef, useState } from "react";
import registerDoctor from "../../axios/doctorService";

export default function DoctorRegistrationForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    const form = formRef.current;

    // Get values
    const fullName = (form.querySelector<HTMLInputElement>('[name="fullName"]')?.value || "").trim();
    const email = (form.querySelector<HTMLInputElement>('[name="email"]')?.value || "").trim();
    const username = (form.querySelector<HTMLInputElement>('[name="username"]')?.value || "").trim();
    const password = (form.querySelector<HTMLInputElement>('[name="password"]')?.value || "");
    const specialization = (form.querySelector<HTMLSelectElement>('[name="specialization"]')?.value || "");
    const experience = (form.querySelector<HTMLInputElement>('[name="experience"]')?.value || "");
    const phone = (form.querySelector<HTMLInputElement>('[name="phone"]')?.value || "");

    // Reset errors
    const newErrors: Record<string, string> = {};

    // === VANILLA JS VALIDATIONS ===
    if (!fullName || fullName.length < 2) {
      newErrors.fullName = "Name must be at least 2 characters.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!username || username.length < 3) {
      newErrors.username = "Username must be at least 3 characters.";
    }

    if (!password || password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }

    if (!specialization) {
      newErrors.specialization = "Please select a specialization.";
    }

    if (!experience || isNaN(Number(experience)) || Number(experience) < 0 || Number(experience) > 50) {
      newErrors.experience = "Enter valid years of experience (0-50).";
    }

    const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]*$/;
    if (phone && !phoneRegex.test(phone)) {
      newErrors.phone = "Please enter a valid phone number.";
    }

    // If errors, stop submission
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Prepare data
    const doctorData = {
      fullName,
      email,
      username,
      password,
      specialization,
      experience: parseInt(experience),
      phone: phone || '',
    };

    try {
      await registerDoctor(doctorData);
      alert("Doctor registration submitted successfully!");
      form.reset();
      setErrors({});
    } catch (err) {
      console.error(err);
      setErrors({ global: "Registration failed. Try again." });
    }
  };

  return (
    <div className="flex justify-center items-center">
      <div className="flex flex-col bg-white gap-4 w-full max-w-4xl p-6 rounded-lg shadow-md">
        <h2 className="text-3xl font-bold text-gray-800 text-center">
          Doctor Registration
        </h2>

        <form ref={formRef} className="space-y-8" onSubmit={handleSubmit} noValidate>
          {/* Global Error */}
          {errors.global && (
            <div className="mb-4 p-4 bg-red-100 text-red-700 rounded">
              {errors.global}
            </div>
          )}

          {/* Account Information */}
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-4 border-b pb-2">
              Account Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="fullName"
                  className="w-full border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter full name"
                />
                {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Email *
                </label>
                <input
                  type="text"
                  name="email"
                  className="w-full border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter email"
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>

              {/* Username */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Username *
                </label>
                <input
                  type="text"
                  name="username"
                  className="w-full border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter username"
                />
                {errors.username && <p className="text-red-500 text-sm mt-1">{errors.username}</p>}
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Password *
                </label>
                <input
                  type="text"
                  name="password"
                  className="w-full border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter password"
                />
                {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
              </div>
            </div>
          </div>

          {/* Professional Information */}
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-4 border-b pb-2">
              Professional Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Specialization */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Specialization *
                </label>
                <select
                  name="specialization"
                  className="w-full border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Specialty</option>
                  <option value="cardiology">Cardiology</option>
                  <option value="pediatrics">Pediatrics</option>
                  <option value="dermatology">Dermatology</option>
                  <option value="neurology">Neurology</option>
                  <option value="orthopedics">Orthopedics</option>
                  <option value="ophthalmology">Ophthalmology</option>
                  <option value="psychiatry">Psychiatry</option>
                  <option value="surgery">Surgery</option>
                  <option value="radiology">Radiology</option>
                  <option value="anesthesiology">Anesthesiology</option>
                </select>
                {errors.specialization && <p className="text-red-500 text-sm mt-1">{errors.specialization}</p>}
              </div>

              {/* Experience */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Years of Experience *
                </label>
                <input
                  type="text"
                  name="experience"
                  className="w-full border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-500"
                  placeholder="Years of experience"
                />
                {errors.experience && <p className="text-red-500 text-sm mt-1">{errors.experience}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Phone Number
                </label>
                <input
                  type="text"
                  name="phone"
                  className="w-full border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter phone number"
                />
                {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
              </div>
            </div>
          </div>

          {/* Submit */}
          <div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Register Doctor
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
