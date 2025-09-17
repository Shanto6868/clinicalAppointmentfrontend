import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DocBridge - Clinical Appointment System",
  description: "Book appointments with healthcare professionals easily",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans">
        {children}
      </body>
    </html>
  );
}