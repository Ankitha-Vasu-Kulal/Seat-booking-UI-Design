import type { Metadata } from "next";
import "../styles/index.css";
import { BookingProvider } from "./context/BookingContext";

export const metadata: Metadata = {
  title: "SeatBook - Office Workspace Booking System",
  description: "Modern seat booking system for enterprise workspace management",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body> <BookingProvider>   {/* ← must be HERE, not inside individual pages */}
          {children}
        </BookingProvider></body>
    </html>
  );
}
