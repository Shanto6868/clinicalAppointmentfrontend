"use client";
import { use } from 'react';


const doctorsData: Record<string, { name: string; specialty: string; bio: string }> = {
  'dr-smith': {
    name: 'Dr. Sarah Smith',
    specialty: 'Cardiology',
    bio: 'Board-certified cardiologist with over 15 years of experience.'
  },
  'dr-johnson': {
    name: 'Dr. Michael Johnson',
    specialty: 'Pediatrics', 
    bio: 'Dedicated pediatrician with a passion for children\'s health.'
  },
  'dr-williams': {
    name: 'Dr. Emily Williams',
    specialty: 'Dermatology',
    bio: 'Specializes in medical and cosmetic dermatology.'
  }
};

interface DoctorPageProps {
  params: Promise<{ id: string }>;
}

export default function DoctorId({ params }: DoctorPageProps) {
  const { id } = use(params);
  const doctor = doctorsData[id];
  
  if (!doctor) {
    return (
      <>
        <h1>Doctor Not Found</h1>
        <p>No doctor found with ID: {id}</p>
        <a href="/doctors">Back to Doctors</a>

        <style jsx>{`
          h1 {
            color: #dc2626;
            margin-bottom: 15px;
          }
          
          p {
            color: #6b7280;
            margin-bottom: 20px;
          }
          
          a {
            color: #2563eb;
            text-decoration: none;
          }
          
          a:hover {
            text-decoration: underline;
          }
        `}</style>
      </>
    );
  }
  
  return (
    <>
      <h1>Doctor Profile</h1>
      
      <div className="doctor-info">
        <h2>{doctor.name}</h2>
        <p><strong>Specialty:</strong> {doctor.specialty}</p>
        <p><strong>Bio:</strong> {doctor.bio}</p>
        <p><strong>ID:</strong> {id}</p>
      </div>
      
      <a href="/doctors">Back to All Doctors</a>

      <style jsx>{`
        h1 {
          color: #1f2937;
          margin-bottom: 20px;
        }
        
        .doctor-info {
          background: #f9fafb;
          padding: 20px;
          border-radius: 8px;
          margin-bottom: 20px;
        }
        
        h2 {
          color: #2563eb;
          margin-bottom: 15px;
        }
        
        p {
          color: #4b5563;
          margin: 10px 0;
          line-height: 1.6;
        }
        
        strong {
          color: #374151;
        }
        
        a {
          color: #2563eb;
          text-decoration: none;
        }
        
        a:hover {
          text-decoration: underline;
        }
      `}</style>
    </>
  );
}