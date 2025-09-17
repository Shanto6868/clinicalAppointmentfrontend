// app/register/page.tsx
'use client';

import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import BackButton from '../components/BackButton';
import PatientRegistrationForm from '../components/registration/PatientRegistrationForm';
import DoctorRegistrationForm from '../components/registration/DoctorRegistrationForm';
import AdminRegistrationForm from '../components/registration/AdminRegistrationForm';

type UserRole = 'patient' | 'doctor' | 'admin';

export default function RegistrationPage() {
  const [selectedRole, setSelectedRole] = useState<UserRole>('patient');

  const renderForm = () => {
    switch (selectedRole) {
      case 'patient':
        return <PatientRegistrationForm />;
      case 'doctor':
        return <DoctorRegistrationForm />;
      case 'admin':
        return <AdminRegistrationForm />;
      default:
        return <PatientRegistrationForm />;
    }
  };

  const getRoleDescription = () => {
    switch (selectedRole) {
      case 'patient':
        return 'Create your patient account to book appointments, manage your health records, and connect with healthcare providers.';
      case 'doctor':
        return 'Join our network of healthcare professionals. Register as a doctor to manage appointments and provide care to patients.';
      case 'admin':
        return 'Register as an administrator to manage healthcare facilities, staff, and system operations.';
      default:
        return 'Create your account to access healthcare services.';
    }
  };

  return (
    <>
      <Header />

      <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
        <div className="container mx-auto px-4 ">
          <BackButton />

          <div className="bg-white rounded-3xl shadow-2xl p-10">
            <div className="text-center mb-10">
              <h1 className="text-4xl font-extrabold text-gray-900 mb-3 tracking-tight">
                Create Your Account
              </h1>
              <p className="text-gray-600 text-lg">
                Join <span className="font-semibold text-indigo-600">DocBridge</span> as a healthcare professional or patient
              </p>
            </div>

            {/* Role Selection Tabs */}
            <div className="flex justify-center gap-4 mb-8">
              <button
                className={`px-6 py-3 rounded-xl font-medium shadow-md transition-all duration-200 ${
                  selectedRole === 'patient'
                    ? 'bg-blue-600 text-white scale-105'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
                onClick={() => setSelectedRole('patient')}
              >
                👤 Patient
              </button>
              <button
                className={`px-6 py-3 rounded-xl font-medium shadow-md transition-all duration-200 ${
                  selectedRole === 'doctor'
                    ? 'bg-green-600 text-white scale-105'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
                onClick={() => setSelectedRole('doctor')}
              >
                👨‍⚕️ Doctor
              </button>
              <button
                className={`px-6 py-3 rounded-xl font-medium shadow-md transition-all duration-200 ${
                  selectedRole === 'admin'
                    ? 'bg-purple-600 text-white scale-105'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
                onClick={() => setSelectedRole('admin')}
              >
                ⚙️ Admin
              </button>
            </div>

            {/* Role Description */}
            <div className="text-center mb-10">
              <p className="text-gray-700 italic  mx-auto p-8">
                {getRoleDescription()}
              </p>
            </div>

            {/* Role-specific form inside a card */}
            <div>
              {renderForm()}
            </div>

            {/* Divider */}
            <div className="flex items-center my-10">
              <div className="flex-grow border-t border-gray-300"></div>
              <span className="mx-4 text-gray-500 font-medium">OR</span>
              <div className="flex-grow border-t border-gray-300"></div>
            </div>

            {/* Already have account */}
            <div className="text-center">
              <p className="text-gray-700">
                Already have an account?{' '}
                <a href="/login" className="text-blue-600 hover:underline font-semibold">
                  Sign in here
                </a>
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
