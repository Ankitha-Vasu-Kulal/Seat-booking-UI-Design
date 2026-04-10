"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, Building2, MapPin, User, TrendingUp, Download, Search } from "lucide-react";
import { motion } from "motion/react";
import { format, addDays } from "date-fns";
import { AppLayout } from "../../components/AppLayout";

interface Booking {
  id: string;
  userName: string;
  userEmail: string;
  office: string;
  floor: string;
  seat: string;
  date: string;
  status: "upcoming" | "completed" | "cancelled";
}

export default function AdminBookings() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | "upcoming" | "completed" | "cancelled">("all");

  const [bookings] = useState<Booking[]>([
    {
      id: "BK-12345678",
      userName: "John Doe",
      userEmail: "john.doe@company.com",
      office: "San Francisco HQ",
      floor: "Floor 3",
      seat: "A-12",
      date: format(addDays(new Date(), 1), "yyyy-MM-dd"),
      status: "upcoming",
    },
    {
      id: "BK-12345679",
      userName: "Jane Smith",
      userEmail: "jane.smith@company.com",
      office: "New York Office",
      floor: "Floor 2",
      seat: "C-8",
      date: format(addDays(new Date(), 1), "yyyy-MM-dd"),
      status: "upcoming",
    },
    {
      id: "BK-12345680",
      userName: "Mike Johnson",
      userEmail: "mike.j@company.com",
      office: "San Francisco HQ",
      floor: "Floor 1",
      seat: "D-15",
      date: format(addDays(new Date(), -1), "yyyy-MM-dd"),
      status: "completed",
    },
    {
      id: "BK-12345681",
      userName: "Sarah Williams",
      userEmail: "sarah.w@company.com",
      office: "Austin Hub",
      floor: "Floor 2",
      seat: "B-5",
      date: format(addDays(new Date(), 2), "yyyy-MM-dd"),
      status: "upcoming",
    },
    {
      id: "BK-12345682",
      userName: "David Brown",
      userEmail: "david.b@company.com",
      office: "New York Office",
      floor: "Floor 1",
      seat: "A-3",
      date: format(addDays(new Date(), -3), "yyyy-MM-dd"),
      status: "cancelled",
    },
  ]);

  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch =
      booking.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.userEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === "all" || booking.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const totalBookings = bookings.length;
  const upcomingBookings = bookings.filter((b) => b.status === "upcoming").length;
  const completedBookings = bookings.filter((b) => b.status === "completed").length;
  const cancelledBookings = bookings.filter((b) => b.status === "cancelled").length;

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
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-3xl font-semibold text-gray-900 mb-2">Bookings Overview</h1>
                <p className="text-gray-600">Monitor all bookings across offices</p>
              </div>
              <button className="flex items-center gap-2 px-6 py-3 bg-[#3D45AA] text-white rounded-xl hover:bg-[#2E3680] transition-all shadow-lg shadow-[#3D45AA]/20">
                <Download className="w-5 h-5" />
                Export Data
              </button>
            </div>

            {/* Admin Nav */}
            <div className="flex gap-2 bg-white rounded-xl p-2 shadow-sm border border-gray-100 inline-flex">
              <Link
                href="/admin/offices"
                className="px-4 py-2 rounded-lg text-sm transition-all text-gray-600 hover:text-gray-900"
              >
                Offices
              </Link>
              <Link
                href="/admin/seats"
                className="px-4 py-2 rounded-lg text-sm transition-all text-gray-600 hover:text-gray-900"
              >
                Seat Management
              </Link>
              <Link
                href="/admin/bookings"
                className="px-4 py-2 rounded-lg text-sm transition-all relative text-[#3D45AA]"
              >
                Bookings Overview
                <motion.div
                  layoutId="adminActiveTab"
                  className="absolute inset-0 bg-[#3D45AA]/5 rounded-lg -z-10"
                  transition={{ type: "spring", duration: 0.5 }}
                />
              </Link>
            </div>
          </motion.div>

          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Bookings</p>
                  <p className="text-3xl font-semibold text-gray-900">{totalBookings}</p>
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
                  <p className="text-3xl font-semibold text-gray-900">{upcomingBookings}</p>
                </div>
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                  <TrendingUp className="w-7 h-7 text-white" />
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
                  <p className="text-3xl font-semibold text-gray-900">{completedBookings}</p>
                </div>
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                  <Calendar className="w-7 h-7 text-white" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Cancelled</p>
                  <p className="text-3xl font-semibold text-gray-900">{cancelledBookings}</p>
                </div>
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center">
                  <Calendar className="w-7 h-7 text-white" />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Search and Filter */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6"
          >
            <div className="grid md:grid-cols-2 gap-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by name, email, or booking ID..."
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#3D45AA] focus:border-transparent outline-none transition-all"
                />
              </div>
              <div>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value as any)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#3D45AA] focus:border-transparent outline-none transition-all"
                >
                  <option value="all">All Status</option>
                  <option value="upcoming">Upcoming</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>
          </motion.div>

          {/* Bookings Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Booking ID</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">User</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Office</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Location</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Date</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredBookings.map((booking, index) => (
                    <motion.tr
                      key={booking.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.05 * index }}
                      className="hover:bg-gray-50"
                    >
                      <td className="px-6 py-4">
                        <span className="font-mono text-sm font-semibold text-gray-900">{booking.id}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#3D45AA] to-[#5B63D1] flex items-center justify-center flex-shrink-0">
                            <User className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <div className="text-sm font-medium text-gray-900">{booking.userName}</div>
                            <div className="text-xs text-gray-500">{booking.userEmail}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Building2 className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-700">{booking.office}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-700">
                            {booking.floor}, {booking.seat}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-700">
                            {format(new Date(booking.date), "MMM dd, yyyy")}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs border ${
                            booking.status === "upcoming"
                              ? "bg-blue-50 text-blue-700 border-blue-200"
                              : booking.status === "completed"
                              ? "bg-green-50 text-green-700 border-green-200"
                              : "bg-red-50 text-red-700 border-red-200"
                          }`}
                        >
                          <span className="capitalize">{booking.status}</span>
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredBookings.length === 0 && (
              <div className="py-12 text-center">
                <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600">No bookings found matching your search</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </AppLayout>
  );
}
