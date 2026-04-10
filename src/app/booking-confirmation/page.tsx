"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Check, Calendar, Building2, MapPin, ArrowRight, Download, Share2 } from "lucide-react";
import { motion } from "motion/react";
// import confetti from "canvas-confetti";
import { AppLayout } from "../components/AppLayout";
import { useBooking } from "../context/BookingContext";

export default function BookingConfirmation() {
  const router = useRouter();
  const { bookingData } = useBooking();
  const { office, floor, date, seat } = bookingData;
  const [showConfetti, setShowConfetti] = useState(false);
const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null; // prevents server/client mismatch flash

  console.log(office)
  console.log(floor)
  console.log(date)
  console.log(seat)
  // useEffect(() => {
  //   if (!showConfetti) {
  //     // Trigger confetti
  //     const duration = 2000;
  //     const end = Date.now() + duration;

  //     const frame = () => {
  //       confetti({
  //         particleCount: 3,
  //         angle: 60,
  //         spread: 55,
  //         origin: { x: 0 },
  //         colors: ["#3D45AA", "#DA3D20", "#F8843F", "#FFF19B"],
  //       });
  //       confetti({
  //         particleCount: 3,
  //         angle: 120,
  //         spread: 55,
  //         origin: { x: 1 },
  //         colors: ["#3D45AA", "#DA3D20", "#F8843F", "#FFF19B"],
  //       });

  //       if (Date.now() < end) {
  //         requestAnimationFrame(frame);
  //       }
  //     };

  //     frame();
  //     setShowConfetti(true);
  //   }
  // }, [showConfetti]);

  const bookingDetails = [
    { label: "Office", value: office, icon: Building2 },
    { label: "Floor", value: floor, icon: MapPin },
    { label: "Date", value: date, icon: Calendar },
    { label: "Seat", value: seat?.id, icon: MapPin },
  ];

  return (
    <AppLayout>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-3xl mx-auto px-6 py-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl p-12 shadow-xl border border-gray-100 text-center"
          >
            {/* Success Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-green-500/30"
            >
              <Check className="w-12 h-12 text-white" strokeWidth={3} />
            </motion.div>

            {/* Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h1 className="text-3xl font-semibold text-gray-900 mb-3">
                Booking Confirmed! 
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                Your seat has been successfully reserved
              </p>
            </motion.div>

            {/* Booking Details Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-gradient-to-br from-[#3D45AA] to-[#2E3680] rounded-2xl p-8 mb-8 text-left"
            >
              <h2 className="text-lg font-semibold text-white mb-6">Booking Details</h2>
              <div className="space-y-4">
                {bookingDetails.map((detail, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="flex items-center justify-between p-4 bg-white/10 rounded-xl backdrop-blur-sm"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                        <detail.icon className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-white/80 text-sm">{detail.label}</span>
                    </div>
                    <span className="text-white font-semibold">{detail.value}</span>
                  </motion.div>
                ))}
              </div>

              {/* Booking ID */}
              <div className="mt-6 pt-6 border-t border-white/20">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-white/80">Booking ID</span>
                  <span className="text-white font-mono">BK-{Date.now().toString().slice(-8)}</span>
                </div>
              </div>
            </motion.div>

            {/* Action Buttons */}
            {/* <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="grid md:grid-cols-2 gap-4 mb-6"
            >
              <button className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors">
                <Download className="w-4 h-4" />
                Download Receipt
              </button>
              <button className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors">
                <Share2 className="w-4 h-4" />
                Share Booking
              </button>
            </motion.div> */}

            {/* Navigation Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                href="/my-bookings"
                className="flex-1 px-6 py-3 bg-[#3D45AA] text-white rounded-xl hover:bg-[#2E3680] transition-all shadow-lg shadow-[#3D45AA]/20 flex items-center justify-center gap-2"
              >
                View My Bookings
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/dashboard"
                className="flex-1 px-6 py-3 bg-white border-2 border-gray-200 text-gray-700 rounded-xl hover:border-[#3D45AA] hover:text-[#3D45AA] transition-all"
              >
                Book Another Seat
              </Link>
            </motion.div>

            {/* Info Box */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-8 p-4 bg-[#FFF19B]/20 border border-[#FFF19B]/50 rounded-xl"
            >
              <p className="text-sm text-gray-700">
                📧 A confirmation email has been sent to your registered email address
              </p>
            </motion.div>
          </motion.div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="mt-8 text-center"
          >
            <p className="text-sm text-gray-600">
              Need to make changes?{" "}
              <Link
                href="/my-bookings"
                className="text-[#3D45AA] hover:text-[#2E3680] font-medium"
              >
                Manage your bookings
              </Link>
            </p>
          </motion.div>
        </div>
      </div>
    </AppLayout>
  );
}
