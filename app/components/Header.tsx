'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
            <Link href="/" className="logo">
            <img src="logo.png" alt="DocBridge Logo" className="logo-icon" style={{ width: 100, height: 100 }} />
            <span className="logo-text">DocBridge</span>
            </Link>
          
          <nav className="nav">
            <Link 
              href="/" 
              className={pathname === '/' ? 'nav-link active' : 'nav-link'}
            >
              Home
            </Link>
            <Link 
              href="/doctors" 
              className={pathname === '/doctors' ? 'nav-link active' : 'nav-link'}
            >
              Doctors
            </Link>
            <Link 
              href="/services" 
              className={pathname === '/services' ? 'nav-link active' : 'nav-link'}
            >
              Services
            </Link>
            <Link 
              href="/about" 
              className={pathname === '/about' ? 'nav-link active' : 'nav-link'}
            >
              About Us
            </Link>
            <Link 
              href="/contact" 
              className={pathname === '/contact' ? 'nav-link active' : 'nav-link'}
            >
              Contact
            </Link>
            <Link 
              href="/dashboard" 
              className={pathname === '/dashboard' ? 'nav-link active' : 'nav-link'}
            >
              Dashboard
            </Link>
          </nav>
          
          <div className="auth-buttons">
            <Link href="/login" className="btn btn-outline">
              Login
            </Link>
            <Link href="/register" className="btn btn-primary">
              Register
            </Link>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .header {
          background-color: white;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          padding: 15px 0;
          position: sticky;
          top: 0;
          z-index: 100;
        }
        
        .header-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .logo {
          display: flex;
          align-items: center;
          text-decoration: none;
          font-weight: 700;
          font-size: 1.5rem;
          color: #2563eb;
        }
        
        .logo-icon {
          margin-right: 10px;
          font-size: 1.8rem;
        }
        
        .nav {
          display: flex;
          gap: 25px;
        }
        
        .nav-link {
          text-decoration: none;
          color: #4b5563;
          font-weight: 500;
          padding: 8px 0;
          position: relative;
          transition: color 0.3s;
        }
        
        .nav-link:hover {
          color: #2563eb;
        }
        
        .nav-link.active {
          color: #2563eb;
        }
        
        .nav-link.active::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 3px;
          background-color: #2563eb;
          border-radius: 2px;
        }
        
        .auth-buttons {
          display: flex;
          gap: 15px;
        }
        
        .btn {
          padding: 10px 20px;
          border-radius: 6px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
          display: inline-block;
          font-size: 0.9rem;
        }
        
        .btn-primary {
          background-color: #2563eb;
          color: white;
          border: none;
        }
        
        .btn-primary:hover {
          background-color: #1d4ed8;
        }
        
        .btn-outline {
          background-color: transparent;
          color: #2563eb;
          border: 1px solid #2563eb;
        }
        
        .btn-outline:hover {
          background-color: #2563eb;
          color: white;
        }
        
        @media (max-width: 1024px) {
          .nav {
            gap: 15px;
          }
        }
        
        @media (max-width: 768px) {
          .header-content {
            flex-direction: column;
            gap: 15px;
          }
          
          .nav {
            gap: 10px;
            flex-wrap: wrap;
            justify-content: center;
          }
          
          .auth-buttons {
            margin-top: 10px;
          }
        }
      `}</style>
    </header>
  );
}