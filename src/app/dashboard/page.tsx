"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Building2, MapPin, Calendar as CalendarIcon, ArrowRight, Users } from "lucide-react";
import { motion } from "motion/react";
import { format } from "date-fns";
import { AppLayout } from "../components/AppLayout";
import { useBooking } from "../context/BookingContext";

export default function Dashboard() {
  const router = useRouter();
  const { updateBookingData } = useBooking();
  const [selectedOffice, setSelectedOffice] = useState("");
  const [selectedFloor, setSelectedFloor] = useState("");
  const [selectedDate, setSelectedDate] = useState(format(new Date(), "yyyy-MM-dd"));
   const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
 const [startMeridian, setStartMeridian] = useState("");
  const [endMeridian, setEndMeridian] = useState("");
  const offices = [
    { id: "sf-hq", name: "San Francisco HQ", address: "123 Market St", floors: 5, available: 45 },
    { id: "ny-office", name: "New York Office", address: "456 Broadway", floors: 3, available: 28 },
    { id: "austin-hub", name: "Austin Hub", address: "789 Congress Ave", floors: 2, available: 18 },
  ];

  const timeSlots = [
    "01:00",
    "02:00",
    "03:00",
    "04:00",
    "05:00",
    "06:00",
    "07:00",
    "08:00",
    "09:00",
    "10:00",
    "11:00",
    "12:00",
  ];

  const meridians = ["AM", "PM"];
  
  const floors = selectedOffice
    ? Array.from({ length: offices.find((o) => o.id === selectedOffice)?.floors || 0 }, (_, i) => ({
        id: `floor-${i + 1}`,
        name: `Floor ${i + 1}`,
        available: Math.floor(Math.random() * 20) + 10,
      }))
    : [];

  const handleBookSeat = () => {
    if (selectedOffice && selectedFloor && selectedDate) {
      updateBookingData({ office: selectedOffice, floor: selectedFloor, date: selectedDate });
      console.log(selectedDate,selectedFloor,selectedOffice)
      router.push("/seat-selection");
    }
  };

  const stats = [
    { label: "Your Bookings", value: "3", icon: CalendarIcon, color: "from-[#3D45AA] to-[#5B63D1]" },
    { label: "Available Seats", value: "91", icon: MapPin, color: "from-[#F8843F] to-[#DA3D20]" },
    { label: "Team Members", value: "24", icon: Users, color: "from-[#DA3D20] to-[#F8843F]" },
  ];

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
            <h1 className="text-3xl font-semibold text-gray-900 mb-2">Welcome back, John 👋</h1>
            <p className="text-gray-600">Book your workspace for a productive day</p>
          </motion.div>

          {/* Stats Cards */}
          {/* <div className="grid md:grid-cols-3 gap-6 mb-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                    <p className="text-3xl font-semibold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                    <stat.icon className="w-7 h-7 text-white" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div> */}

          {/* Main Booking Section */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Booking Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-2 bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
            >
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Book a Seat</h2>

              <div className="space-y-6">
                {/* Select Office */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Select Office
                  </label>
                  <div className="grid md:grid-cols-3 gap-4">
                    {offices.map((office) => (
                      <motion.button
                        key={office.id}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          setSelectedOffice(office.id);
                          setSelectedFloor("");
                        }}
                        className={`p-4 rounded-xl border-2 text-left transition-all ${
                          selectedOffice === office.id
                            ? "border-[#3D45AA] bg-[#3D45AA]/5"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                            selectedOffice === office.id
                              ? "bg-gradient-to-br from-[#3D45AA] to-[#5B63D1]"
                              : "bg-gray-100"
                          }`}>
                            <Building2 className={`w-5 h-5 ${selectedOffice === office.id ? "text-white" : "text-gray-600"}`} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-gray-900 mb-1">{office.name}</div>
                            <div className="text-xs text-gray-600 mb-2">{office.address}</div>
                            <div className="flex items-center gap-2 text-xs">
                              {/* <span className="px-2 py-1 bg-green-50 text-green-700 rounded-md">
                                {office.available} available
                              </span> */}
                            </div>
                          </div>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Select Floor */}
                {selectedOffice && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Select Floor
                    </label>
                    <div className="grid grid-cols-5 gap-3">
                      {floors.map((floor) => (
                        <motion.button
                          key={floor.id}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setSelectedFloor(floor.id)}
                          className={`p-4 rounded-xl border-2 transition-all ${
                            selectedFloor === floor.id
                              ? "border-[#3D45AA] bg-[#3D45AA]/5"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <div className="text-center">
                            <div className={`text-lg font-semibold mb-1 ${
                              selectedFloor === floor.id ? "text-[#3D45AA]" : "text-gray-900"
                            }`}>
                              {floor.name}
                            </div>
                            {/* <div className="text-xs text-gray-600">{floor.available} seats</div> */}
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Select Date */}
                <div>
                  <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-3">
                    Select Date
                  </label>
                  <div className="relative">
                    <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      id="date"
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      min={format(new Date(), "yyyy-MM-dd")}
                      className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#3D45AA] focus:border-transparent outline-none transition-all"
                    />
                  </div>
                </div>


                 {/* Shift Timing (NEW FEATURE) */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Start Time
                  </label>
                  <div className="flex gap-2">
                  <select
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full p-3 border rounded-xl bg-gray-50"
                  >
                    <option value="">Select</option>
                    {timeSlots.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                   <select value={startMeridian} onChange={(e) => setStartMeridian(e.target.value)} className="p-3 border rounded-xl bg-gray-50">
                        <option value="">AM/PM</option>
                        {meridians.map((m) => <option key={m}>{m}</option>)}
                      </select>
                      </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    End Time
                  </label>
                  <div className="flex gap-2">
                  <select
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="w-full p-3 border rounded-xl bg-gray-50"
                  >
                    <option value="">Select</option>
                    {timeSlots
                      // .filter((t) => t > startTime)
                      .map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                  </select>
                   <select value={endMeridian} onChange={(e) => setEndMeridian(e.target.value)} className="p-3 border rounded-xl bg-gray-50">
                        <option value="">AM/PM</option>
                        {meridians.map((m) => <option key={m}>{m}</option>)}
                      </select>
                      </div>
                </div>
              </div>

                {/* Book Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleBookSeat}
                  disabled={!selectedOffice || !selectedFloor || !selectedDate}
                  className="w-full py-4 bg-[#3D45AA] text-white rounded-xl hover:bg-[#2E3680] transition-all shadow-lg shadow-[#3D45AA]/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  Continue to Seat Selection
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </div>
            </motion.div>

            {/* Quick Actions & Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              {/* Quick Actions */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <button
                    onClick={() => router.push("/my-bookings")}
                    className="w-full p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors text-left flex items-center justify-between group"
                  >
                    <span className="text-sm text-gray-700">View My Bookings</span>
                    <ArrowRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button
                    onClick={() => router.push("/admin/offices")}
                    className="w-full p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors text-left flex items-center justify-between group"
                  >
                    <span className="text-sm text-gray-700">Admin Panel</span>
                    <ArrowRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>

              {/* Upcoming Bookings */}
              <div className="bg-gradient-to-br from-[#3D45AA] to-[#2E3680] rounded-2xl p-6 text-white">
                <h3 className="font-semibold mb-4">Next Booking</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <CalendarIcon className="w-4 h-4" />
                    <span className="text-sm">Tomorrow, March 30</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4" />
                    <span className="text-sm">San Francisco HQ - Floor 3</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">Seat A-12</span>
                  </div>
                </div>
              </div>

              {/* Tips */}
              <div className="bg-[#FFF19B]/20 rounded-2xl p-6 border border-[#FFF19B]/50">
                <h3 className="font-semibold text-gray-900 mb-2">💡 Pro Tip</h3>
                <p className="text-sm text-gray-700">
                  Book seats near windows for better natural lighting and a more productive day!
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
