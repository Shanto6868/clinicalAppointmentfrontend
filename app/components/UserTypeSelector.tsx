"use client";

interface UserTypeSelectorProps {
  userType: string;
  setUserType: (type: string) => void;
}

export default function UserTypeSelector({ userType, setUserType }: UserTypeSelectorProps) {
  return (
    <div className="user-type">
      <button 
        className={`user-type-btn ${userType === 'patient' ? 'active' : ''}`}
        onClick={() => setUserType('patient')}
      >
        Patient
      </button>
      <button 
        className={`user-type-btn ${userType === 'doctor' ? 'active' : ''}`}
        onClick={() => setUserType('doctor')}
      >
        Doctor
      </button>
      <button 
        className={`user-type-btn ${userType === 'admin' ? 'active' : ''}`}
        onClick={() => setUserType('admin')}
      >
        Admin
      </button>
    </div>
  );
}