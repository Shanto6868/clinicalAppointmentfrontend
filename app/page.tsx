"use client";

import Header from './components/Header';
import Footer from './components/Footer';
import Link from 'next/link';

export default function Home() {
  return (


    
    <div className="page-container">
     
      <Header />
      


      <main className="main-content">
        <section className="hero">
          <div className="container">
            <h1>Welcome to DocBridge</h1>
            <p className="hero-subtitle">
              Your trusted platform for connecting with healthcare professionals and booking appointments seamlessly.
            </p>
            
            <div className="hero-actions">
              <Link href="/dashboard" className="btn btn-primary">
                Go to Dashboard
              </Link>
            </div>
          </div>
        </section>
        
        <section className="features">
          <div className="container">
            <h2 className="section-title">How It Works</h2>
            
            <div className="grid grid-3">
              <div className="feature-card">
                <div className="feature-icon">1</div>
                <h3>Create Account</h3>
                <p>Register as a patient, doctor, or admin to get started with our services.</p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">2</div>
                <h3>Find Provider</h3>
                <p>Search for doctors by specialty, availability, or location.</p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">3</div>
                <h3>Book Appointment</h3>
                <p>Schedule your appointment at a convenient time with your chosen provider.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
      
      <style jsx>{`
        .page-container {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }
        
        .main-content {
          flex: 1;
        }
        
        .hero {
          background: linear-gradient(135deg, #dbeafe 0%, #eff6ff 100%);
          padding: 80px 0;
          text-align: center;
        }
        
        .hero h1 {
          font-size: 2.5rem;
          color: #1e40af;
          margin-bottom: 20px;
        }
        
        .hero-subtitle {
          font-size: 1.2rem;
          color: #4b5563;
          max-width: 700px;
          margin: 0 auto 40px;
          line-height: 1.6;
        }
        
        .hero-actions {
          display: flex;
          justify-content: center;
          gap: 15px;
        }
        
        .features {
          padding: 80px 0;
        }
        
        .section-title {
          text-align: center;
          font-size: 2rem;
          color: #1f2937;
          margin-bottom: 50px;
        }
        
        .feature-card {
          text-align: center;
          padding: 30px 20px;
          border-radius: 10px;
          background: white;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
          transition: transform 0.3s, box-shadow 0.3s;
        }
        
        .feature-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
        }
        
        .feature-icon {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: #dbeafe;
          color: #1e40af;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          font-weight: bold;
          margin: 0 auto 20px;
        }
        
        .feature-card h3 {
          font-size: 1.3rem;
          margin-bottom: 15px;
          color: #1f2937;
        }
        
        .feature-card p {
          color: #6b7280;
          line-height: 1.6;
        }
        
        @media (max-width: 768px) {
          .hero {
            padding: 60px 0;
          }
          
          .hero h1 {
            font-size: 2rem;
          }
          
          .grid-3 {
            grid-template-columns: 1fr;
          }
          
          .hero-actions {
            flex-direction: column;
            align-items: center;
          }
        }
      `}</style>
    </div>
  );
}