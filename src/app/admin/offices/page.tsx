"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, MapPin, Plus, Edit2, Trash2, Users } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { AppLayout } from "../../components/AppLayout";

interface Office {
  id: string;
  name: string;
  address: string;
  floors: number;
  totalSeats: number;
  bookedSeats: number;
}

export default function AdminOffices() {
  const pathname = usePathname();
  const [offices, setOffices] = useState<Office[]>([
    {
      id: "sf-hq",
      name: "San Francisco HQ",
      address: "123 Market St, San Francisco, CA 94103",
      floors: 5,
      totalSeats: 120,
      bookedSeats: 75,
    },
    {
      id: "ny-office",
      name: "New York Office",
      address: "456 Broadway, New York, NY 10013",
      floors: 3,
      totalSeats: 85,
      bookedSeats: 57,
    },
    {
      id: "austin-hub",
      name: "Austin Hub",
      address: "789 Congress Ave, Austin, TX 78701",
      floors: 2,
      totalSeats: 50,
      bookedSeats: 32,
    },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingOffice, setEditingOffice] = useState<Office | null>(null);

  const handleDeleteOffice = (id: string) => {
    setOffices(offices.filter((office) => office.id !== id));
  };

  const totalOffices = offices.length;
  const totalSeats = offices.reduce((sum, office) => sum + office.totalSeats, 0);
  const totalBooked = offices.reduce((sum, office) => sum + office.bookedSeats, 0);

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
                <h1 className="text-3xl font-semibold text-gray-900 mb-2">Office Management</h1>
                <p className="text-gray-600">Manage offices and their configurations</p>
              </div>
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-2 px-6 py-3 bg-[#3D45AA] text-white rounded-xl hover:bg-[#2E3680] transition-all shadow-lg shadow-[#3D45AA]/20"
              >
                <Plus className="w-5 h-5" />
                Add Office
              </button>
            </div>

            {/* Admin Nav */}
            <div className="flex gap-2 bg-white rounded-xl p-2 shadow-sm border border-gray-100 inline-flex">
              <Link
                href="/admin/offices"
                className="px-4 py-2 rounded-lg text-sm transition-all relative text-[#3D45AA]"
              >
                Offices
                <motion.div
                  layoutId="adminActiveTab"
                  className="absolute inset-0 bg-[#3D45AA]/5 rounded-lg -z-10"
                  transition={{ type: "spring", duration: 0.5 }}
                />
              </Link>
              <Link
                href="/admin/seats"
                className="px-4 py-2 rounded-lg text-sm transition-all text-gray-600 hover:text-gray-900"
              >
                Seat Management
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
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Offices</p>
                  <p className="text-3xl font-semibold text-gray-900">{totalOffices}</p>
                </div>
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#3D45AA] to-[#5B63D1] flex items-center justify-center">
                  <Building2 className="w-7 h-7 text-white" />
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
                  <p className="text-sm text-gray-600 mb-1">Total Seats</p>
                  <p className="text-3xl font-semibold text-gray-900">{totalSeats}</p>
                </div>
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#F8843F] to-[#DA3D20] flex items-center justify-center">
                  <MapPin className="w-7 h-7 text-white" />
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
                  <p className="text-sm text-gray-600 mb-1">Occupancy Rate</p>
                  <p className="text-3xl font-semibold text-gray-900">
                    {Math.round((totalBooked / totalSeats) * 100)}%
                  </p>
                </div>
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                  <Users className="w-7 h-7 text-white" />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Offices List */}
          <div className="space-y-4">
            {offices.map((office, index) => (
              <motion.div
                key={office.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex gap-4 flex-1">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#3D45AA] to-[#5B63D1] flex items-center justify-center flex-shrink-0">
                      <Building2 className="w-8 h-8 text-white" />
                    </div>

                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">{office.name}</h3>
                      <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                        <MapPin className="w-4 h-4" />
                        {office.address}
                      </div>

                      <div className="grid grid-cols-4 gap-6">
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Floors</p>
                          <p className="text-sm font-semibold text-gray-900">{office.floors}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Total Seats</p>
                          <p className="text-sm font-semibold text-gray-900">{office.totalSeats}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Booked</p>
                          <p className="text-sm font-semibold text-gray-900">{office.bookedSeats}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Available</p>
                          <p className="text-sm font-semibold text-green-600">
                            {office.totalSeats - office.bookedSeats}
                          </p>
                        </div>
                      </div>

                      {/* Occupancy Bar */}
                      <div className="mt-4">
                        <div className="flex items-center justify-between text-xs text-gray-600 mb-2">
                          <span>Occupancy</span>
                          <span>{Math.round((office.bookedSeats / office.totalSeats) * 100)}%</span>
                        </div>
                        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${(office.bookedSeats / office.totalSeats) * 100}%` }}
                            transition={{ delay: 0.5 + index * 0.1, duration: 0.8 }}
                            className="h-full bg-gradient-to-r from-[#3D45AA] to-[#5B63D1] rounded-full"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 ml-4">
                    <button
                      onClick={() => setEditingOffice(office)}
                      className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                      title="Edit office"
                    >
                      <Edit2 className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleDeleteOffice(office.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete office"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Add/Edit Office Modal */}
        <AnimatePresence>
          {(showAddModal || editingOffice) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-6"
              onClick={() => {
                setShowAddModal(false);
                setEditingOffice(null);
              }}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-2xl p-8 max-w-lg w-full shadow-2xl"
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-6">
                  {editingOffice ? "Edit Office" : "Add New Office"}
                </h3>

                <form className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Office Name
                    </label>
                    <input
                      type="text"
                      defaultValue={editingOffice?.name}
                      placeholder="e.g., San Francisco HQ"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#3D45AA] focus:border-transparent outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Address
                    </label>
                    <input
                      type="text"
                      defaultValue={editingOffice?.address}
                      placeholder="e.g., 123 Market St, San Francisco, CA"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#3D45AA] focus:border-transparent outline-none transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Number of Floors
                      </label>
                      <input
                        type="number"
                        defaultValue={editingOffice?.floors}
                        placeholder="5"
                        min="1"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#3D45AA] focus:border-transparent outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Total Seats
                      </label>
                      <input
                        type="number"
                        defaultValue={editingOffice?.totalSeats}
                        placeholder="120"
                        min="1"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#3D45AA] focus:border-transparent outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setShowAddModal(false);
                        setEditingOffice(null);
                      }}
                      className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 px-6 py-3 bg-[#3D45AA] text-white rounded-xl hover:bg-[#2E3680] transition-all shadow-lg shadow-[#3D45AA]/20"
                    >
                      {editingOffice ? "Save Changes" : "Add Office"}
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AppLayout>
  );
}
