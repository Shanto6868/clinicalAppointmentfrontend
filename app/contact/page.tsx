"use client";
import Header from '../components/Header';
import Footer from '../components/Footer';
import BackButton from '../components/BackButton';

export default function Contact() {
  return (
    <>
      <Header />
      
      <main className="main-content">
        <div className="container">
          <BackButton />
          
          <h1 className="page-title">Contact Us</h1>
          
          <div className="contact-content">
            <div className="contact-info">
              <h2>Get in Touch</h2>
              <p>
                Have questions or need assistance? We're here to help. Reach out to us through 
                any of the following channels or fill out the contact form.
              </p>
              
              <div className="contact-details">
                <div className="contact-item">
                  <h3>Address</h3>
                  <p>123 Medical Plaza, Healthcare City, HC 12345</p>
                </div>
                
                <div className="contact-item">
                  <h3>Phone</h3>
                  <p>(123) 456-7890</p>
                </div>
                
                <div className="contact-item">
                  <h3>Email</h3>
                  <p>info@docbridge.com</p>
                </div>
                
                <div className="contact-item">
                  <h3>Hours</h3>
                  <p>Monday - Friday: 8:00 AM - 6:00 PM</p>
                  <p>Saturday: 9:00 AM - 2:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </div>
            
            <div className="contact-form-container">
              <h2>Send us a Message</h2>
              <form className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input type="text" id="name" required />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" required />
                </div>
                
                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input type="text" id="subject" required />
                </div>
                
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" rows={5} required></textarea>
                </div>
                
                <button type="submit" className="btn btn-primary">Send Message</button>
              </form>
            </div>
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
          margin-bottom: 40px;
          text-align: center;
        }
        
        .contact-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 50px;
          max-width: 1000px;
          margin: 0 auto;
        }
        
        .contact-info h2,
        .contact-form-container h2 {
          font-size: 1.8rem;
          color: #374151;
          margin-bottom: 20px;
          padding-bottom: 10px;
          border-bottom: 2px solid #e5e7eb;
        }
        
        .contact-info p {
          margin-bottom: 30px;
          line-height: 1.7;
          color: #4b5563;
        }
        
        .contact-details {
          display: flex;
          flex-direction: column;
          gap: 25px;
        }
        
        .contact-item h3 {
          font-size: 1.2rem;
          color: #2563eb;
          margin-bottom: 8px;
        }
        
        .contact-item p {
          color: #6b7280;
          margin-bottom: 5px;
        }
        
        .contact-form {
          margin-top: 20px;
        }
        
        .form-group {
          margin-bottom: 20px;
        }
        
        .form-group label {
          display: block;
          margin-bottom: 8px;
          font-weight: 500;
          color: #374151;
        }
        
        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 12px;
          border: 1px solid #d1d5db;
          border-radius: 6px;
          font-size: 1rem;
          font-family: inherit;
        }
        
        .form-group textarea {
          resize: vertical;
        }
        
        .btn {
          padding: 12px 24px;
          border-radius: 6px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
          display: inline-block;
          border: none;
          font-size: 1rem;
        }
        
        .btn-primary {
          background-color: #2563eb;
          color: white;
        }
        
        .btn-primary:hover {
          background-color: #1d4ed8;
        }
        
        @media (max-width: 768px) {
          .contact-content {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}