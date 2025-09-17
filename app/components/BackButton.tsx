'use client';

import { useRouter } from 'next/navigation';

export default function BackButton() {
  const router = useRouter();
  
  return (
    <>
      <button 
        onClick={() => router.back()}
        className="back-button"
      >
        ← Back
      </button>

      <style jsx>{`
        .back-button {
          display: flex;
          align-items: center;
          color: #2563eb;
          background: none;
          border: none;
          cursor: pointer;
          font-size: 1rem;
          margin-bottom: 20px;
          padding: 5px 0;
        }
        
        .back-button:hover {
          color: #1d4ed8;
          text-decoration: underline;
        }
      `}</style>
    </>
  );
}