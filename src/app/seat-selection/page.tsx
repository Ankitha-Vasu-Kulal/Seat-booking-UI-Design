"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Check, MapPin, Monitor, Wifi, Coffee, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import * as Tooltip from "@radix-ui/react-tooltip";
import { AppLayout } from "../components/AppLayout";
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

export default function SeatSelection() {
  const router = useRouter();
  const { bookingData, updateBookingData } = useBooking();
  const { office, floor, date } = bookingData;

  const [seats, setSeats] = useState<Seat[]>([]);
  const [selectedSeat, setSelectedSeat] = useState<Seat | null>(null);
useEffect(() => {
  setSeats(generateSeats());  // random only runs on client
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
      setSeats(seats.map((s) => ({
        ...s,
        status: s.id === seat.id ? "selected" : s.status === "selected" ? "available" : s.status,
      })));
      setSelectedSeat(seat);
    }
  };

  const handleConfirmBooking = () => {
    if (selectedSeat) {
      updateBookingData({ seat: selectedSeat });
      router.push("/booking-confirmation");
    }
  };

  const getSeatColor = (status: SeatStatus) => {
    switch (status) {
      case "available":
        return "bg-green-50 border-green-200 hover:bg-green-100 hover:border-green-300";
      case "booked":
        return "bg-red-50 border-red-200 cursor-not-allowed";
      case "blocked":
        return "bg-gray-100 border-gray-300 cursor-not-allowed";
      case "selected":
        return "bg-[#3D45AA] border-[#3D45AA] text-white";
    }
  };

  const availableCount = seats.filter((s) => s.status === "available").length;
  const bookedCount = seats.filter((s) => s.status === "booked").length;

  return (
    <AppLayout>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <button
              onClick={() => router.push("/dashboard")}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Back to Dashboard
            </button>
            <h1 className="text-3xl font-semibold text-gray-900 mb-2">Select Your Seat</h1>
            <p className="text-gray-600">
              {office} • {floor} • {date}
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-4 gap-6">
            {/* Seat Map */}
            <div className="lg:col-span-3">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
              >
                {/* Legend */}
                <div className="flex items-center gap-6 mb-8 pb-6 border-b border-gray-200">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-green-50 border-2 border-green-200 rounded-lg"></div>
                    <span className="text-sm text-gray-700">Available ({availableCount})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-red-50 border-2 border-red-200 rounded-lg"></div>
                    <span className="text-sm text-gray-700">Booked ({bookedCount})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gray-100 border-2 border-gray-300 rounded-lg"></div>
                    <span className="text-sm text-gray-700">Blocked</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-[#3D45AA] border-2 border-[#3D45AA] rounded-lg"></div>
                    <span className="text-sm text-gray-700">Selected</span>
                  </div>
                </div>

                {/* Seating Grid */}
                <Tooltip.Provider>
                  <div className="space-y-4">
                    {/* Front Label */}
                    <div className="text-center mb-6">
                      <div className="inline-block px-6 py-2 bg-gray-100 rounded-full text-sm text-gray-600">
                        ← Windows
                      </div>
                    </div>

                    {["A", "B", "C", "D", "E", "F"].map((row) => (
                      <div key={row} className="flex items-center gap-3">
                        <div className="w-8 text-center font-semibold text-gray-700">{row}</div>
                        <div className="flex-1 grid grid-cols-8 gap-3">
                          {seats
                            .filter((seat) => seat.row === row)
                            .map((seat) => (
                              <Tooltip.Root key={seat.id} delayDuration={0}>
                                <Tooltip.Trigger asChild>
                                  <motion.button
                                    whileHover={{ scale: seat.status === "available" ? 1.05 : 1 }}
                                    whileTap={{ scale: seat.status === "available" ? 0.95 : 1 }}
                                    onClick={() => handleSeatClick(seat)}
                                    className={`aspect-square rounded-xl border-2 transition-all flex items-center justify-center relative ${getSeatColor(
                                      seat.status
                                    )}`}
                                  >
                                    <div className="text-xs font-medium">
                                      {seat.status === "selected" ? (
                                        <Check className="w-5 h-5" />
                                      ) : (
                                        seat.number
                                      )}
                                    </div>
                                    {seat.nearWindow && (
                                      <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#FFF19B] rounded-full border border-gray-200"></div>
                                    )}
                                  </motion.button>
                                </Tooltip.Trigger>
                                <Tooltip.Portal>
                                  <Tooltip.Content
                                    className="bg-gray-900 text-white px-4 py-3 rounded-lg shadow-xl max-w-xs z-50"
                                    sideOffset={5}
                                  >
                                    <div className="space-y-2">
                                      <div className="font-semibold">Seat {seat.id}</div>
                                      <div className="text-sm opacity-90">
                                        Status:{" "}
                                        <span className="capitalize">{seat.status}</span>
                                      </div>
                                      {seat.amenities && seat.amenities.length > 0 && (
                                        <div className="text-sm opacity-90">
                                          <div className="mb-1">Amenities:</div>
                                          <div className="flex flex-wrap gap-1">
                                            {seat.amenities.map((amenity) => (
                                              <span
                                                key={amenity}
                                                className="px-2 py-0.5 bg-white/20 rounded text-xs"
                                              >
                                                {amenity}
                                              </span>
                                            ))}
                                          </div>
                                        </div>
                                      )}
                                    </div>
                                    <Tooltip.Arrow className="fill-gray-900" />
                                  </Tooltip.Content>
                                </Tooltip.Portal>
                              </Tooltip.Root>
                            ))}
                        </div>
                      </div>
                    ))}

                    {/* Back Label */}
                    <div className="text-center mt-6">
                      <div className="inline-block px-6 py-2 bg-gray-100 rounded-full text-sm text-gray-600">
                        Windows →
                      </div>
                    </div>
                  </div>
                </Tooltip.Provider>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="sticky top-24 space-y-6"
              >
                {/* Selected Seat Info */}
                <AnimatePresence mode="wait">
                  {selectedSeat ? (
                    <motion.div
                      key="selected"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
                    >
                      <h3 className="font-semibold text-gray-900 mb-4">Selected Seat</h3>
                      <div className="space-y-4">
                        <div className="p-4 bg-[#3D45AA]/5 rounded-xl border border-[#3D45AA]/20">
                          <div className="text-2xl font-semibold text-[#3D45AA] mb-2">
                            {selectedSeat.id}
                          </div>
                          <div className="text-sm text-gray-600">
                            Row {selectedSeat.row}, Seat {selectedSeat.number}
                          </div>
                        </div>

                        {selectedSeat.amenities && selectedSeat.amenities.length > 0 && (
                          <div>
                            <div className="text-sm font-medium text-gray-700 mb-2">Amenities</div>
                            <div className="space-y-2">
                              {selectedSeat.amenities.map((amenity) => (
                                <div key={amenity} className="flex items-center gap-2 text-sm text-gray-600">
                                  {amenity === "Monitor" && <Monitor className="w-4 h-4" />}
                                  {amenity === "Standing Desk" && <MapPin className="w-4 h-4" />}
                                  {amenity === "Window Seat" && <Coffee className="w-4 h-4" />}
                                  <span>{amenity}</span>
                                </div>
                              ))}
                              <div className="flex items-center gap-2 text-sm text-gray-600">
                                <Wifi className="w-4 h-4" />
                                <span>High-Speed WiFi</span>
                              </div>
                            </div>
                          </div>
                        )}

                        <button
                          onClick={handleConfirmBooking}
                          className="w-full py-3 bg-[#3D45AA] text-white rounded-xl hover:bg-[#2E3680] transition-all shadow-lg shadow-[#3D45AA]/20"
                        >
                          Confirm Booking
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="empty"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
                    >
                      <div className="text-center">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          <MapPin className="w-8 h-8 text-gray-400" />
                        </div>
                        <h3 className="font-semibold text-gray-900 mb-2">No Seat Selected</h3>
                        <p className="text-sm text-gray-600">
                          Click on an available seat to view details and book
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Tips */}
                <div className="bg-[#FFF19B]/20 rounded-2xl p-6 border border-[#FFF19B]/50">
                  <h3 className="font-semibold text-gray-900 mb-2">💡 Tips</h3>
                  <ul className="text-sm text-gray-700 space-y-2">
                    <li>• Window seats have natural light</li>
                    <li>• Yellow dots indicate special amenities</li>
                    <li>• Hover over seats for details</li>
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
