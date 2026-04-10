"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Check, MapPin, Monitor, Wifi, Coffee, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import * as Tooltip from "@radix-ui/react-tooltip";
import { useBooking } from "../context/BookingContext";

type SeatStatus = "available" | "booked" | "blocked" | "selected";

interface Seat {
  id: string;
  row: string;
  number: number;
  status: SeatStatus;
  amenities?: string[];
  nearWindow?: boolean;
}

export function SeatSelection() {
  const router = useRouter();
const { updateBookingData } = useBooking();
  const [seats, setSeats] = useState<Seat[]>([]);
  const [selectedSeat, setSelectedSeat] = useState<Seat | null>(null);

  //  FIX: run only on client (prevents hydration error)
  useEffect(() => {
    setSeats(generateSeats());
  }, []);

  function generateSeats(): Seat[] {
    const rows = ["A", "B", "C", "D", "E", "F"];
    const seatsPerRow = 8;
    const allSeats: Seat[] = [];

    rows.forEach((row) => {
      for (let i = 1; i <= seatsPerRow; i++) {
        const random = Math.random();
        let status: SeatStatus = "available";

        if (random < 0.3) status = "booked";
        else if (random < 0.35) status = "blocked";

        const amenities: string[] = [];
        if (Math.random() > 0.5) amenities.push("Monitor");
        if (Math.random() > 0.6) amenities.push("Standing Desk");
        if (i === 1 || i === seatsPerRow) amenities.push("Window Seat");

        allSeats.push({
          id: `${row}-${i}`,
          row,
          number: i,
          status,
          amenities,
          nearWindow: i === 1 || i === seatsPerRow,
        });
      }
    });

    return allSeats;
  }

  const handleSeatClick = (seat: Seat) => {
    if (seat.status === "available") {
      setSeats((prev) =>
        prev.map((s) => ({
          ...s,
          status:
            s.id === seat.id
              ? "selected"
              : s.status === "selected"
              ? "available"
              : s.status,
        }))
      );
      setSelectedSeat(seat);
    }
  };

  // const handleConfirmBooking = () => {
  //   if (selectedSeat) {
  //     router.push("/booking-confirmation");
  //   }
  // };
  const handleConfirmBooking = () => {
  if (selectedSeat) {
    updateBookingData({ seat: selectedSeat }); //  THIS IS MISSING
    router.push("/booking-confirmation");
  }
};

  const availableCount = seats.filter((s) => s.status === "available").length;
  const bookedCount = seats.filter((s) => s.status === "booked").length;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
          <button
            onClick={() => router.push("/dashboard")}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </button>

          <h1 className="text-3xl font-semibold text-gray-900 mb-2">
            Select Your Seat
          </h1>
        </motion.div>

        {/* Seat Counts */}
        <div className="mb-6 flex gap-6">
          <span>Available: {availableCount}</span>
          <span>Booked: {bookedCount}</span>
        </div>

        {/* Seats */}
        <Tooltip.Provider>
          <div className="grid grid-cols-8 gap-3">
            {seats.map((seat) => (
              <Tooltip.Root key={seat.id}>
                <Tooltip.Trigger asChild>
                  <motion.button
                    onClick={() => handleSeatClick(seat)}
                    className="border p-2 rounded"
                  >
                    {seat.number}
                  </motion.button>
                </Tooltip.Trigger>

                <Tooltip.Portal>
                  <Tooltip.Content className="bg-black text-white p-2 rounded">
                    {seat.id} ({seat.status})
                  </Tooltip.Content>
                </Tooltip.Portal>
              </Tooltip.Root>
            ))}
          </div>
        </Tooltip.Provider>

        {/* Selected Seat */}
        <AnimatePresence>
          {selectedSeat && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              Selected: {selectedSeat.id}
            </motion.div>
          )}
        </AnimatePresence>
        <motion.button
  onClick={handleConfirmBooking}
  disabled={!selectedSeat}
  className="mt-6 w-full py-4 bg-[#3D45AA] text-white rounded-xl disabled:opacity-50"
>
  Confirm Booking
</motion.button>
      </div>
    </div>
  );
}