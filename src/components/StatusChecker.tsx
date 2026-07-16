import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Search, 
  Hash, 
  BookOpen, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  HelpCircle, 
  ArrowRight,
  ShieldAlert,
  Download,
  Phone,
  FileCheck2,
  CalendarCheck2
} from 'lucide-react';
import { Booking, StudentClass } from '../types';
import DetailedMarksCertificate from './DetailedMarksCertificate';

interface StatusCheckerProps {
  bookings: Booking[];
  initialRoll?: string;
  initialClass?: StudentClass;
}

export default function StatusChecker({ bookings, initialRoll = '', initialClass = '10th' }: StatusCheckerProps) {
  const [rollNumber, setRollNumber] = useState(initialRoll);
  const [studentClass, setStudentClass] = useState<StudentClass>(initialClass);
  const [searched, setSearched] = useState(!!initialRoll);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(
    initialRoll ? bookings.find(b => b.rollNumber === initialRoll && b.studentClass === initialClass) || null : null
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);
    
    const found = bookings.find(
      b => b.rollNumber.trim() === rollNumber.trim() && b.studentClass === studentClass
    );
    setSelectedBooking(found || null);
  };

  // Helper to get status badge style
  const getStatusBadge = (status: Booking['status']) => {
    switch (status) {
      case 'Pending Verification':
        return {
          bg: 'bg-amber-50 text-amber-800 border-amber-200',
          icon: <Clock className="w-4 h-4 text-amber-700 animate-pulse" />,
          label: 'Pending Verification',
          desc: 'Aapki payment ki tasdeeq (verification) ho rahi hai.'
        };
      case 'Payment Verified':
      case 'Result Booked (Awaiting Announcement)':
        return {
          bg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
          icon: <CheckCircle className="w-4 h-4 text-emerald-700" />,
          label: 'Pre-Registered Successfully',
          desc: 'Payment tasdeeq ho chuki hai. Board result jaari hotey hi SMS/WhatsApp mil jayega!'
        };
      case 'Result Released':
        return {
          bg: 'bg-blue-50 text-blue-800 border-blue-200',
          icon: <FileCheck2 className="w-4 h-4 text-blue-700" />,
          label: 'Result Out / Released',
          desc: 'Result officially jaari ho chuka hai! Aap neeche detailed marks certificate (DMC) dekh sakte hain.'
        };
      case 'Rejected':
        return {
          bg: 'bg-red-50 text-red-800 border-red-200',
          icon: <ShieldAlert className="w-4 h-4 text-red-700" />,
          label: 'Registration Rejected',
          desc: 'Transaction ID ghalt hone ya screenshot saaf na honay ki wajah se booking reject ho gayi.'
        };
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      {/* Search Bar Card */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 sm:p-8">
        <div className="text-center max-w-lg mx-auto mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 font-sans">
            Check Booking & Result Status
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Apna Roll Number aur Class select kar ke registration ka live status maloom karein.
          </p>
        </div>

        <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
          {/* Class Select */}
          <div className="sm:col-span-4">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
              Select Class Group
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <BookOpen className="w-4 h-4" />
              </div>
              <select
                id="search-class"
                value={studentClass}
                onChange={(e) => setStudentClass(e.target.value as StudentClass)}
                className="pl-9 w-full py-3 border border-gray-200 rounded-xl bg-white focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600 transition-all text-gray-900 cursor-pointer text-sm"
              >
                <option value="9th">9th Class (Part-I)</option>
                <option value="10th">10th Class (Part-II)</option>
              </select>
            </div>
          </div>

          {/* Roll number Input */}
          <div className="sm:col-span-5">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
              Enter Roll Number
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <Hash className="w-4 h-4" />
              </div>
              <input
                id="search-roll"
                type="text"
                maxLength={8}
                placeholder="E.g. 412051"
                required
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value.replace(/\D/g, ''))}
                className="pl-9 w-full py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600 transition-all text-gray-900 bg-white placeholder-gray-400 text-sm font-semibold"
              />
            </div>
          </div>

          {/* Search Button */}
          <div className="sm:col-span-3">
            <button
              id="search-btn"
              type="submit"
              className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-3 px-4 rounded-xl shadow-md hover:shadow-emerald-900/10 transition-colors flex items-center justify-center gap-2 cursor-pointer text-sm"
            >
              <Search className="w-4 h-4" />
              Search Status
            </button>
          </div>
        </form>
      </div>

      {/* RESULTS DISPLAY PANEL */}
      {searched && (
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {selectedBooking ? (
            <div className="space-y-6">
              
              {/* Live Tracking Information */}
              <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                <div className="bg-emerald-800/10 border-b border-emerald-800/10 px-6 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                  <div>
                    <span className="text-[10px] text-emerald-800 font-bold uppercase tracking-widest font-mono">
                      Booking Registration Receipt
                    </span>
                    <h3 className="text-lg font-bold text-gray-900 font-sans mt-0.5">
                      {selectedBooking.fullName}
                    </h3>
                  </div>
                  <div className="text-xs text-gray-500 font-mono sm:text-right">
                    <p>Booking ID: <strong className="text-gray-800">{selectedBooking.id}</strong></p>
                    <p>Submitted: {new Date(selectedBooking.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-6">
                  {/* Status Banner */}
                  {(() => {
                    const badge = getStatusBadge(selectedBooking.status);
                    if (!badge) return null;
                    return (
                      <div className={`border rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${badge.bg}`}>
                        <div className="flex gap-3 items-start">
                          <div className="p-2.5 rounded-lg bg-white shadow-sm shrink-0 mt-0.5 sm:mt-0">
                            {badge.icon}
                          </div>
                          <div>
                            <span className="text-[10px] uppercase font-extrabold tracking-wider opacity-80 font-sans">
                              Current Status
                            </span>
                            <h4 className="font-extrabold text-base tracking-tight mt-0.5">
                              {badge.label}
                            </h4>
                            <p className="text-xs opacity-90 mt-1">{badge.desc}</p>
                          </div>
                        </div>

                        {selectedBooking.statusRemarks && (
                          <div className="bg-white/60 text-xs text-gray-800 py-2 px-3 rounded-lg border border-black/5 font-medium max-w-xs">
                            <strong>Note from Board Office:</strong> {selectedBooking.statusRemarks}
                          </div>
                        )}
                      </div>
                    );
                  })()}

                  {/* Visual Status Progress Tracker Timeline */}
                  <div>
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-widest font-mono block mb-4">
                      Registration Progress Timeline
                    </span>

                    <div className="relative">
                      {/* Progress Line */}
                      <div className="absolute top-5 left-6 right-6 h-1 bg-gray-100 -z-10 hidden sm:block">
                        <div 
                          className="h-full bg-emerald-600 transition-all duration-500"
                          style={{
                            width: selectedBooking.status === 'Pending Verification' ? '25%' :
                                   selectedBooking.status === 'Rejected' ? '25%' :
                                   selectedBooking.status === 'Result Released' ? '100%' : '66%'
                          }}
                        />
                      </div>

                      {/* Steps Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 sm:gap-4 relative z-10 text-center sm:text-left">
                        {/* Step 1: Registered */}
                        <div className="flex sm:flex-col items-center gap-3 sm:gap-2">
                          <div className="w-10 h-10 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center shadow-md">
                            1
                          </div>
                          <div className="text-left sm:text-center">
                            <h5 className="font-bold text-xs text-gray-800">Booking Received</h5>
                            <span className="text-[10px] text-gray-400 block mt-0.5">Payment Screenshot Attached</span>
                          </div>
                        </div>

                        {/* Step 2: Verification */}
                        <div className="flex sm:flex-col items-center gap-3 sm:gap-2">
                          <div className={`w-10 h-10 rounded-full font-bold flex items-center justify-center shadow-md ${
                            selectedBooking.status === 'Rejected' 
                              ? 'bg-red-600 text-white'
                              : selectedBooking.status !== 'Pending Verification' 
                                ? 'bg-emerald-600 text-white' 
                                : 'bg-amber-500 text-white ring-4 ring-amber-100 animate-pulse'
                          }`}>
                            2
                          </div>
                          <div className="text-left sm:text-center">
                            <h5 className="font-bold text-xs text-gray-800">Payment Verification</h5>
                            <span className="text-[10px] text-gray-400 block mt-0.5">
                              {selectedBooking.status === 'Rejected' ? 'Rejected' : 'TID Status Approved'}
                            </span>
                          </div>
                        </div>

                        {/* Step 3: Verified Pre-registered */}
                        <div className="flex sm:flex-col items-center gap-3 sm:gap-2">
                          <div className={`w-10 h-10 rounded-full font-bold flex items-center justify-center shadow-md ${
                            selectedBooking.status === 'Result Released'
                              ? 'bg-emerald-600 text-white'
                              : (selectedBooking.status === 'Payment Verified' || selectedBooking.status === 'Result Booked (Awaiting Announcement)')
                                ? 'bg-emerald-600 text-white ring-4 ring-emerald-100'
                                : 'bg-gray-100 text-gray-400'
                          }`}>
                            3
                          </div>
                          <div className="text-left sm:text-center">
                            <h5 className="font-bold text-xs text-gray-800">Result Pre-registered</h5>
                            <span className="text-[10px] text-gray-400 block mt-0.5">Awaiting Official Release</span>
                          </div>
                        </div>

                        {/* Step 4: Result Out */}
                        <div className="flex sm:flex-col items-center gap-3 sm:gap-2">
                          <div className={`w-10 h-10 rounded-full font-bold flex items-center justify-center shadow-md ${
                            selectedBooking.status === 'Result Released'
                              ? 'bg-blue-600 text-white ring-4 ring-blue-100'
                              : 'bg-gray-100 text-gray-400'
                          }`}>
                            4
                          </div>
                          <div className="text-left sm:text-center">
                            <h5 className="font-bold text-xs text-gray-800">Result Released</h5>
                            <span className="text-[10px] text-gray-400 block mt-0.5">DMC Slip Active</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Summary Student info */}
                  <div className="border-t border-gray-100 pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-medium text-gray-700">
                    <div>
                      <span className="text-gray-400 block">ROLL NUMBER:</span>
                      <strong className="text-gray-900 text-sm">{selectedBooking.rollNumber}</strong>
                    </div>
                    <div>
                      <span className="text-gray-400 block">CLASS GROUP:</span>
                      <strong className="text-gray-900 text-sm">{selectedBooking.studentClass} Class (Matric)</strong>
                    </div>
                    <div>
                      <span className="text-gray-400 block">NOTIFICATION PHONE:</span>
                      <strong className="text-gray-900 text-sm flex items-center gap-1">
                        <Phone className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                        {selectedBooking.phoneNumber}
                      </strong>
                    </div>
                  </div>

                </div>
              </div>

              {/* DETAILED MARKS CERTIFICATE PORTION (ONLY IF RELEASED) */}
              {selectedBooking.status === 'Result Released' && selectedBooking.resultData ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <DetailedMarksCertificate result={selectedBooking.resultData} />
                </motion.div>
              ) : selectedBooking.status === 'Result Released' ? (
                // Safe Fallback if resultData is missing but status is released
                <div className="bg-white rounded-2xl p-6 border border-gray-200 text-center">
                  <p className="text-gray-500">Result has been marked as released, but marks sheet data is not formatted yet.</p>
                </div>
              ) : (
                // Result not released yet notification
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 text-center text-amber-900 max-w-2xl mx-auto">
                  <CalendarCheck2 className="w-8 h-8 text-amber-600 mx-auto mb-2" />
                  <h4 className="font-bold">Result Awaiting Official Release</h4>
                  <p className="text-xs text-amber-800/90 mt-1 leading-relaxed">
                    Aapki payment verified ho chuki hai! BISE Larkana Board jaise hi 2026 ke ssc annual results announced karega, aapka DMC marksheet yahan live ho jayegi aur aapko WhatsApp/SMS ke zariye bhi report mil jayegi. Baraye meharbani is page ko mahfooz rakhein.
                  </p>
                </div>
              )}

            </div>
          ) : (
            /* Not Found Alert */
            <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center max-w-xl mx-auto text-red-900 space-y-3">
              <AlertTriangle className="w-10 h-10 text-red-600 mx-auto" />
              <div>
                <h4 className="font-bold text-lg">No Booking Registration Found</h4>
                <p className="text-xs text-red-800/80 mt-1">
                  Humein Roll Number <strong>{rollNumber}</strong> ({studentClass} class) ke liye koi active booking request nahi mili.
                </p>
              </div>
              <div className="bg-white/50 p-4 rounded-lg text-xs text-left text-gray-700 space-y-1">
                <p className="font-bold text-gray-800">Mumkina Wajoohaat (Possible Reasons):</p>
                <ol className="list-decimal pl-4 space-y-1 mt-1 text-[11px]">
                  <li>Aapne abhi tak online pre-registration form submit nahi kiya hai.</li>
                  <li>Sarch karte waqt Roll number ya Class select karne mein ghalti hui hai.</li>
                  <li>Aapne kisi aur board ka roll number daal diya hai. (Yeh portal sirf <strong>BISE Larkana</strong> ke liye hai).</li>
                </ol>
              </div>
              <p className="text-xs font-semibold pt-2 text-emerald-800">
                Wazeh rahe ke aap dynamic simulations aur mock-results ko check karne ke liye live dashboard (Admin Panel) mein jaakar naye records bana sakte hain!
              </p>
            </div>
          )}
        </motion.div>
      )}

    </div>
  );
}
