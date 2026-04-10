"use client";

import { useState } from "react";
import Link from "next/link";
import { Building2, MapPin, Lock, Unlock, Filter } from "lucide-react";
import { motion } from "motion/react";
import { AppLayout } from "../../components/AppLayout";

type SeatStatus = "available" | "booked" | "blocked";

interface Seat {
  id: string;
  office: string;
  floor: string;
  status: SeatStatus;
}

export default function AdminSeats() {
  const [selectedOffice, setSelectedOffice] = useState("all");
  const [selectedFloor, setSelectedFloor] = useState("all");

  const [seats, setSeats] = useState<Seat[]>([
    { id: "A-1", office: "San Francisco HQ", floor: "Floor 1", status: "available" },
    { id: "A-2", office: "San Francisco HQ", floor: "Floor 1", status: "booked" },
    { id: "A-3", office: "San Francisco HQ", floor: "Floor 1", status: "blocked" },
    { id: "A-4", office: "San Francisco HQ", floor: "Floor 1", status: "available" },
    { id: "B-1", office: "San Francisco HQ", floor: "Floor 2", status: "available" },
    { id: "B-2", office: "San Francisco HQ", floor: "Floor 2", status: "booked" },
    { id: "C-1", office: "New York Office", floor: "Floor 1", status: "available" },
    { id: "C-2", office: "New York Office", floor: "Floor 1", status: "blocked" },
  ]);

  const offices = ["San Francisco HQ", "New York Office", "Austin Hub"];

  const toggleSeatBlock = (seatId: string) => {
    setSeats(
      seats.map((seat) =>
        seat.id === seatId
          ? { ...seat, status: seat.status === "blocked" ? "available" : "blocked" }
          : seat
      )
    );
  };

  const filteredSeats = seats.filter((seat) => {
    if (selectedOffice !== "all" && seat.office !== selectedOffice) return false;
    if (selectedFloor !== "all" && seat.floor !== selectedFloor) return false;
    return true;
  });

  const blockedCount = seats.filter((s) => s.status === "blocked").length;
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
            <div className="mb-4">
              <h1 className="text-3xl font-semibold text-gray-900 mb-2">Seat Management</h1>
              <p className="text-gray-600">Block or unblock seats across all offices</p>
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
                className="px-4 py-2 rounded-lg text-sm transition-all relative text-[#3D45AA]"
              >
                Seat Management
                <motion.div
                  layoutId="adminActiveTab"
                  className="absolute inset-0 bg-[#3D45AA]/5 rounded-lg -z-10"
                  transition={{ type: "spring", duration: 0.5 }}
                />
              </Link>
              <Link
                href="/admin/bookings"
                className="px-4 py-2 rounded-lg text-sm transition-all text-gray-600 hover:text-gray-900"
              >
                Bookings Overview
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
                  <p className="text-sm text-gray-600 mb-1">Total Seats</p>
                  <p className="text-3xl font-semibold text-gray-900">{seats.length}</p>
                </div>
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#3D45AA] to-[#5B63D1] flex items-center justify-center">
                  <MapPin className="w-7 h-7 text-white" />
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
                  <p className="text-sm text-gray-600 mb-1">Available</p>
                  <p className="text-3xl font-semibold text-gray-900">{availableCount}</p>
                </div>
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                  <Unlock className="w-7 h-7 text-white" />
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
                  <p className="text-sm text-gray-600 mb-1">Booked</p>
                  <p className="text-3xl font-semibold text-gray-900">{bookedCount}</p>
                </div>
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                  <MapPin className="w-7 h-7 text-white" />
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
                  <p className="text-sm text-gray-600 mb-1">Blocked</p>
                  <p className="text-3xl font-semibold text-gray-900">{blockedCount}</p>
                </div>
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center">
                  <Lock className="w-7 h-7 text-white" />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <Filter className="w-5 h-5 text-gray-600" />
              <h3 className="font-semibold text-gray-900">Filters</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Office</label>
                <select
                  value={selectedOffice}
                  onChange={(e) => setSelectedOffice(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#3D45AA] focus:border-transparent outline-none transition-all"
                >
                  <option value="all">All Offices</option>
                  {offices.map((office) => (
                    <option key={office} value={office}>
                      {office}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Floor</label>
                <select
                  value={selectedFloor}
                  onChange={(e) => setSelectedFloor(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#3D45AA] focus:border-transparent outline-none transition-all"
                >
                  <option value="all">All Floors</option>
                  <option value="Floor 1">Floor 1</option>
                  <option value="Floor 2">Floor 2</option>
                  <option value="Floor 3">Floor 3</option>
                </select>
              </div>
            </div>
          </motion.div>

          {/* Seats Table */}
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
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Seat ID</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Office</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Floor</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredSeats.map((seat, index) => (
                    <motion.tr
                      key={seat.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.05 * index }}
                      className="hover:bg-gray-50"
                    >
                      <td className="px-6 py-4">
                        <span className="font-mono font-semibold text-gray-900">{seat.id}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Building2 className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-700">{seat.office}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-700">{seat.floor}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs border ${
                            seat.status === "available"
                              ? "bg-green-50 text-green-700 border-green-200"
                              : seat.status === "booked"
                              ? "bg-blue-50 text-blue-700 border-blue-200"
                              : "bg-red-50 text-red-700 border-red-200"
                          }`}
                        >
                          {seat.status === "blocked" ? (
                            <Lock className="w-3 h-3" />
                          ) : (
                            <Unlock className="w-3 h-3" />
                          )}
                          <span className="capitalize">{seat.status}</span>
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => toggleSeatBlock(seat.id)}
                          disabled={seat.status === "booked"}
                          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all ${
                            seat.status === "blocked"
                              ? "bg-green-50 text-green-700 hover:bg-green-100"
                              : seat.status === "booked"
                              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                              : "bg-red-50 text-red-700 hover:bg-red-100"
                          }`}
                        >
                          {seat.status === "blocked" ? (
                            <>
                              <Unlock className="w-4 h-4" />
                              Unblock
                            </>
                          ) : (
                            <>
                              <Lock className="w-4 h-4" />
                              Block
                            </>
                          )}
                        </button>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Info Box */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-6 p-4 bg-[#FFF19B]/20 border border-[#FFF19B]/50 rounded-xl"
          >
            <p className="text-sm text-gray-700">
              💡 <strong>Tip:</strong> Blocked seats cannot be booked by users. Use this for maintenance 
              or special reservations. Booked seats cannot be blocked until the booking is cancelled.
            </p>
          </motion.div>
        </div>
      </div>
    </AppLayout>
  );
}
