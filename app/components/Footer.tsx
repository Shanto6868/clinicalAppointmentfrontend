// app/components/Footer.tsx
"use client";
import Link from "next/link";


export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>DocBridge</h3>
              <p>Connecting patients with healthcare professionals for seamless appointment booking.</p>
            </div>
            
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><Link href="/about">About Us</Link></li>
                <li><Link href="/contact">Contact Us</Link></li>
                <li><Link href="/services">Services</Link></li>
                <li><Link href="/dashboard">Dashboard</Link></li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h4>Contact Information</h4>
              <p>123 Medical Plaza</p>
              <p>Healthcare City, HC 12345</p>
              <p>Phone: (123) 456-7890</p>
              <p>Email: info@docbridge.com</p>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} DocBridge. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        .footer {
          background-color: #1f2937;
          color: white;
          padding: 40px 0 20px;
          margin-top: auto;
        }
        
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }
        
        .footer-content {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 30px;
          margin-bottom: 30px;
        }
        
        .footer-section h3 {
          color: #3b82f6;
          margin-bottom: 15px;
          font-size: 1.5rem;
        }
        
        .footer-section h4 {
          margin-bottom: 15px;
          font-size: 1.2rem;
        }
        
        .footer-section p {
          margin-bottom: 10px;
          color: #d1d5db;
        }
        
        .footer-section ul {
          list-style: none;
        }
        
        .footer-section ul li {
          margin-bottom: 10px;
        }
        
        .footer-section a {
          color: #d1d5db;
          text-decoration: none;
          transition: color 0.3s;
        }
        
        .footer-section a:hover {
          color: #3b82f6;
        }
        
        .footer-bottom {
          border-top: 1px solid #374151;
          padding-top: 20px;
          text-align: center;
          color: #9ca3af;
        }
        
        @media (max-width: 768px) {
          .footer-content {
            grid-template-columns: 1fr;
            text-align: center;
          }
        }
      `}</style>
    </>
  );
}