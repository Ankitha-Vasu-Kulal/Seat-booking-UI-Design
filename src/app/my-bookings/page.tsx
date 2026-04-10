"use client";

import { useState } from "react";
import { Calendar, Building2, MapPin, Clock, X, CheckCircle2, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { format, addDays } from "date-fns";
import { AppLayout } from "../components/AppLayout";

interface Booking {
  id: string;
  userName: string;
  userEmail: string;
  office: string;
  floor: string;
  seat: string;
  date: string;
  status: "upcoming" | "completed" | "cancelled";
  bookingTime: string;
}

export default function MyBookings() {
  const [bookings, setBookings] = useState<Booking[]>([
    {
      id: "BK-12345678",
      userName: "John Doe",
      userEmail: "john.doe@company.com",
      office: "San Francisco HQ",
      floor: "Floor 3",
      seat: "A-12",
      date: format(addDays(new Date(), 1), "yyyy-MM-dd"),
      status: "upcoming",
      bookingTime: "2 hours ago",
    },
    {
      id: "BK-12345679",
      userName: "John Doe",
      userEmail: "john.doe@company.com",
      office: "New York Office",
      floor: "Floor 2",
      seat: "C-8",
      date: format(addDays(new Date(), 3), "yyyy-MM-dd"),
      status: "upcoming",
      bookingTime: "1 day ago",
    },
    {
      id: "BK-12345680",
      userName: "John Doe",
      userEmail: "john.doe@company.com",
      office: "San Francisco HQ",
      floor: "Floor 1",
      seat: "D-15",
      date: format(addDays(new Date(), -2), "yyyy-MM-dd"),
      status: "completed",
      bookingTime: "3 days ago",
    },
    {
      id: "BK-12345681",
      userName: "John Doe",
      userEmail: "john.doe@company.com",
      office: "Austin Hub",
      floor: "Floor 2",
      seat: "B-5",
      date: format(addDays(new Date(), -5), "yyyy-MM-dd"),
      status: "cancelled",
      bookingTime: "6 days ago",
    },
  ]);

  const [filter, setFilter] = useState<"all" | "upcoming" | "completed" | "cancelled">("all");
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  const handleCancelBooking = (bookingId: string) => {
    setBookings(
      bookings.map((booking) =>
        booking.id === bookingId ? { ...booking, status: "cancelled" } : booking
      )
    );
    setSelectedBooking(null);
  };

  const filteredBookings =
    filter === "all" ? bookings : bookings.filter((b) => b.status === filter);

  const upcomingCount = bookings.filter((b) => b.status === "upcoming").length;
  const completedCount = bookings.filter((b) => b.status === "completed").length;

  const getStatusColor = (status: Booking["status"]) => {
    switch (status) {
      case "upcoming":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "completed":
        return "bg-green-50 text-green-700 border-green-200";
      case "cancelled":
        return "bg-red-50 text-red-700 border-red-200";
    }
  };

  const getStatusIcon = (status: Booking["status"]) => {
    switch (status) {
      case "upcoming":
        return <Clock className="w-4 h-4" />;
      case "completed":
        return <CheckCircle2 className="w-4 h-4" />;
      case "cancelled":
        return <AlertCircle className="w-4 h-4" />;
    }
  };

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
            <h1 className="text-3xl font-semibold text-gray-900 mb-2">My Bookings</h1>
            <p className="text-gray-600">Manage and view all your seat reservations</p>
          </motion.div>

          {/* Stats */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Bookings</p>
                  <p className="text-3xl font-semibold text-gray-900">{bookings.length}</p>
                </div>
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#3D45AA] to-[#5B63D1] flex items-center justify-center">
                  <Calendar className="w-7 h-7 text-white" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Upcoming</p>
                  <p className="text-3xl font-semibold text-gray-900">{upcomingCount}</p>
                </div>
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                  <Clock className="w-7 h-7 text-white" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Completed</p>
                  <p className="text-3xl font-semibold text-gray-900">{completedCount}</p>
                </div>
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7 text-white" />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Filter Tabs */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl p-2 shadow-sm border border-gray-100 mb-6 inline-flex"
          >
            {(["all", "upcoming", "completed", "cancelled"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-6 py-2 rounded-xl capitalize transition-all relative ${
                  filter === tab
                    ? "text-[#3D45AA]"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {tab}
                {filter === tab && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-[#3D45AA]/5 rounded-xl -z-10"
                    transition={{ type: "spring", duration: 0.5 }}
                  />
                )}
              </button>
            ))}
          </motion.div>

          {/* Bookings List */}
          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {filteredBookings.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-white rounded-2xl p-12 shadow-sm border border-gray-100 text-center"
                >
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calendar className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No bookings found</h3>
                  <p className="text-gray-600">You don't have any {filter !== "all" ? filter : ""} bookings yet</p>
                </motion.div>
              ) : (
                filteredBookings.map((booking, index) => (
                  <motion.div
                    key={booking.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1 grid md:grid-cols-5 gap-6">
                        {/* Booking ID & Status */}
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Booking ID</p>
                          <p className="font-mono text-sm font-semibold text-gray-900 mb-2">
                            {booking.id}
                          </p>
                          <span
                            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs border ${getStatusColor(
                              booking.status
                            )}`}
                          >
                            {getStatusIcon(booking.status)}
                            <span className="capitalize">{booking.status}</span>
                          </span>
                        </div>

                        {/* Office */}
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Office</p>
                          <div className="flex items-center gap-2">
                            <Building2 className="w-4 h-4 text-gray-400" />
                            <p className="text-sm text-gray-900">{booking.office}</p>
                          </div>
                        </div>

                        {/* Floor & Seat */}
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Location</p>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-gray-400" />
                            <p className="text-sm text-gray-900">
                              {booking.floor}, {booking.seat}
                            </p>
                          </div>
                        </div>

                        {/* Date */}
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Date</p>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            <p className="text-sm text-gray-900">
                              {format(new Date(booking.date), "MMM dd, yyyy")}
                            </p>
                          </div>
                        </div>

                        {/* Booked Time */}
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Booked</p>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-gray-400" />
                            <p className="text-sm text-gray-900">{booking.bookingTime}</p>
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      {booking.status === "upcoming" && (
                        <button
                          onClick={() => setSelectedBooking(booking)}
                          className="ml-4 p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Cancel booking"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Cancel Confirmation Modal */}
        <AnimatePresence>
          {selectedBooking && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-6"
              onClick={() => setSelectedBooking(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl"
              >
                <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertCircle className="w-8 h-8 text-red-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 text-center mb-2">
                  Cancel Booking?
                </h3>
                <p className="text-gray-600 text-center mb-6">
                  Are you sure you want to cancel this booking? This action cannot be undone.
                </p>

                <div className="bg-gray-50 rounded-xl p-4 mb-6 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Booking ID:</span>
                    <span className="font-mono font-semibold text-gray-900">{selectedBooking.id}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Date:</span>
                    <span className="text-gray-900">
                      {format(new Date(selectedBooking.date), "MMM dd, yyyy")}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Seat:</span>
                    <span className="text-gray-900">{selectedBooking.seat}</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setSelectedBooking(null)}
                    className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors"
                  >
                    Keep Booking
                  </button>
                  <button
                    onClick={() => handleCancelBooking(selectedBooking.id)}
                    className="flex-1 px-6 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors"
                  >
                    Cancel Booking
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AppLayout>
  );
}
