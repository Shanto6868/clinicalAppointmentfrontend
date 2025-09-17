"use client";
import Header from '../components/Header';
import Footer from '../components/Footer';
import BackButton from '../components/BackButton';
import Link from 'next/link';


const doctors = [
  {
    id: 'dr-smith',
    name: 'Dr. Sarah Smith',
    specialty: 'Cardiology',
    experience: '15 years',
    imageUrl: 'arnob.jpg',
  },
  {
    id: 'dr-johnson',
    name: 'Dr. Michael Johnson',
    specialty: 'Pediatrics',
    experience: '12 years',
    imageUrl: 'shanto.jpg',
  },
  {
    id: 'dr-williams',
    name: 'Dr. Emily Williams',
    specialty: 'Dermatology',
    experience: '10 years',
    imageUrl: '/default-doctor.png',
  },
];

export default function DoctorsPage() {
  return (
    <>
      <Header />
      
      <main className="main-content">
        <div className="container">
          <BackButton />
          
          <h1 className="page-title">Our Doctors</h1>
          <p className="page-subtitle">
            Meet our team of experienced healthcare professionals.
          </p>
          
          <div className="doctors-grid">
            {doctors.map(doctor => (
              <div key={doctor.id} className="doctor-card">
                <div className="doctor-image">
                  <img
                    src={doctor.imageUrl || "/default-doctor.png"}
                    alt={doctor.name}
                    style={{
                      width: "120px",
                      height: "120px",
                      borderRadius: "50%",
                      objectFit: "cover",
                      background: "#dbeafe"
                    }}
                  />
                </div>
                <div className="doctor-info">
                  <h3>{doctor.name}</h3>
                  <p className="specialty">{doctor.specialty}</p>
                  <p className="experience">{doctor.experience} experience</p>
                  <Link href={`/doctors/${doctor.id}`} className="btn btn-primary">
                    View Profile
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      
      <Footer />
      
      <style jsx>{`
        .page-title {
          font-size: 2.5rem;
          color: #1f2937;
          margin-bottom: 10px;
          text-align: center;
        }
        
        .page-subtitle {
          font-size: 1.1rem;
          color: #6b7280;
          margin-bottom: 50px;
          text-align: center;
        }
        
        .doctors-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 30px;
          max-width: 1000px;
          margin: 0 auto;
        }
        
        .doctor-card {
          background: white;
          border-radius: 10px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
          overflow: hidden;
          transition: transform 0.3s, box-shadow 0.3s;
        }
        
        .doctor-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
        }
        
        .doctor-image {
          height: 200px;
          background: #dbeafe;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 4rem;
        }
        
        .doctor-info {
          padding: 20px;
          text-align: center;
        }
        
        .doctor-info h3 {
          font-size: 1.3rem;
          color: #1f2937;
          margin-bottom: 10px;
        }
        
        .specialty {
          color: #2563eb;
          font-weight: 500;
          margin-bottom: 8px;
        }
        
        .experience {
          color: #6b7280;
          margin-bottom: 15px;
        }
        
        .btn {
          padding: 10px 20px;
          border-radius: 6px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
          display: inline-block;
        }
        
        .btn-primary {
          background-color: #2563eb;
          color: white;
          border: none;
        }
        
        .btn-primary:hover {
          background-color: #1d4ed8;
        }
        
        @media (max-width: 768px) {
          .doctors-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}