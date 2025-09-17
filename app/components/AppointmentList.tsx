"use client";

interface Appointment {
  id: number;
  doctor: string;
  patient: string;
  date: string;
  time: string;
  status: string;
}

interface AppointmentListProps {
  appointments: Appointment[];
  userType: string;
}

export default function AppointmentList({ appointments, userType }: AppointmentListProps) {
  return (
    <div>
      <div>My Appointments</div>
      <div>
        {appointments.map(appointment => (
          <div key={appointment.id}>
            <div>{userType === 'patient' ? `Doctor: ${appointment.doctor}` : `Patient: ${appointment.patient}`}</div>
            <div>Date: {appointment.date}</div>
            <div>Time: {appointment.time}</div>
            <div>Status: {appointment.status}</div>
          </div>
        ))}
      </div>
    </div>
  );
}