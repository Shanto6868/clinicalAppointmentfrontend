"use client";
import Header from '../components/Header';
import Footer from '../components/Footer';
import BackButton from '../components/BackButton';

export default function About() {
  return (
    <>
      <Header />
      
      <main className="main-content">
        <div className="container">
          <BackButton />
          
          <h1 className="page-title">About DocBridge</h1>
          
          <div className="about-content">
            <section className="about-section">
              <h2>Our Mission</h2>
              <p>
                At DocBridge, our mission is to simplify healthcare access by providing a user-friendly platform 
                that connects patients with qualified doctors, reduces wait times, and improves the overall 
                healthcare experience for everyone.
              </p>
            </section>
            
            <section className="about-section">
              <h2>Our Story</h2>
              <p>
                Founded in 2020, DocBridge emerged from a simple idea: healthcare appointment booking should be 
                as easy as booking a taxi or ordering food online. Our team of healthcare professionals and 
                technology experts came together to create a solution that bridges the gap between patients 
                and healthcare providers.
              </p>
              <p>
                Today, we serve thousands of patients and hundreds of healthcare providers across the country, 
                making healthcare more accessible and efficient.
              </p>
            </section>
            
            <section className="about-section">
              <h2>Our Values</h2>
              <div className="values-grid">
                <div className="value-item">
                  <h3>Patient-Centered Care</h3>
                  <p>We prioritize patient needs and experiences in everything we do.</p>
                </div>
                
                <div className="value-item">
                  <h3>Innovation</h3>
                  <p>We continuously seek new ways to improve healthcare through technology.</p>
                </div>
                
                <div className="value-item">
                  <h3>Transparency</h3>
                  <p>We believe in open communication and honest practices.</p>
                </div>
                
                <div className="value-item">
                  <h3>Accessibility</h3>
                  <p>We strive to make healthcare accessible to everyone, regardless of location or background.</p>
                </div>
              </div>
            </section>
            
            <section className="about-section">
              <h2>Our Team</h2>
              <p>
                Our team consists of experienced healthcare professionals, software engineers, and customer 
                service specialists who are dedicated to making healthcare more accessible and efficient. 
                We're united by our passion for improving the healthcare experience for both patients and providers.
              </p>
            </section>
          </div>
        </div>
      </main>
      
      <Footer />
      
      <style jsx>{`
        .main-content {
          min-height: calc(100vh - 140px);
          padding: 20px 0;
        }
        
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }
        
        .page-title {
          font-size: 2.5rem;
          color: #1f2937;
          margin-bottom: 30px;
          text-align: center;
        }
        
        .about-content {
          max-width: 800px;
          margin: 0 auto;
        }
        
        .about-section {
          margin-bottom: 50px;
        }
        
        .about-section h2 {
          font-size: 1.8rem;
          color: #374151;
          margin-bottom: 20px;
          padding-bottom: 10px;
          border-bottom: 2px solid #e5e7eb;
        }
        
        .about-section p {
          margin-bottom: 15px;
          line-height: 1.7;
          color: #4b5563;
        }
        
        .values-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 25px;
          margin-top: 30px;
        }
        
        .value-item {
          background: #f9fafb;
          padding: 25px;
          border-radius: 8px;
          border-left: 4px solid #2563eb;
        }
        
        .value-item h3 {
          font-size: 1.2rem;
          color: #2563eb;
          margin-bottom: 12px;
        }
        
        .value-item p {
          color: #6b7280;
          line-height: 1.6;
        }
        
        @media (max-width: 768px) {
          .values-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}