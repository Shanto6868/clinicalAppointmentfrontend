"use client";
import Header from '../components/Header';
import Footer from '../components/Footer';
import BackButton from '../components/BackButton';

const services = [
  {
    title: 'General Consultation',
    description: 'Comprehensive health assessment and consultation with our general practitioners.',
    icon: '🩺'
  },
  {
    title: 'Specialist Referrals',
    description: 'Access to specialized medical care through our network of specialists.',
    icon: '👨‍⚕️'
  },
  {
    title: 'Preventive Care',
    description: 'Regular check-ups and screenings to maintain your health and prevent diseases.',
    icon: '🛡️'
  },
  {
    title: 'Chronic Disease Management',
    description: 'Ongoing care and support for managing chronic health conditions.',
    icon: '❤️'
  },
  {
    title: 'Mental Health Services',
    description: 'Counseling and psychiatric services for mental health and wellbeing.',
    icon: '🧠'
  },
  {
    title: 'Telemedicine',
    description: 'Virtual consultations with healthcare providers from the comfort of your home.',
    icon: '📱'
  }
];

export default function Services() {
  return (
    <div className="page-container">
      <Header />
      
      <main className="main-content">
        <div className="container">
          <BackButton />
          
          <h1 className="page-title">Our Services</h1>
          <p className="page-subtitle">
            We offer a comprehensive range of healthcare services to meet your needs.
          </p>
          
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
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
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }
        
        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 30px;
          max-width: 1000px;
          margin: 0 auto;
        }
        
        .service-card {
          background: white;
          border-radius: 10px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
          padding: 30px;
          text-align: center;
          transition: transform 0.3s, box-shadow 0.3s;
        }
        
        .service-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
        }
        
        .service-icon {
          font-size: 3rem;
          margin-bottom: 20px;
        }
        
        .service-card h3 {
          font-size: 1.3rem;
          color: #1f2937;
          margin-bottom: 15px;
        }
        
        .service-card p {
          color: #6b7280;
          line-height: 1.6;
        }
        
        @media (max-width: 768px) {
          .services-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}