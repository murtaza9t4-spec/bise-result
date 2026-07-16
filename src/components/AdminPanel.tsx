import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Database, 
  Clock, 
  CheckCircle, 
  XCircle, 
  FileCheck2, 
  DollarSign, 
  Eye, 
  Award, 
  TrendingUp,
  AlertCircle,
  HelpCircle,
  FileText,
  Search,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  UserCheck,
  Lock,
  Unlock,
  LogOut,
  Key,
  EyeOff,
  Mail
} from 'lucide-react';
import { Booking, BookingStatus, ResultReport, StudentClass, SubjectMarks } from '../types';
import { DEFAULT_SUBJECTS_LIST, SEED_RESULTS } from '../data/mockData';
import logoUrl from '../assets/images/bise_larkana_logo_1784168280750.jpg';

interface AdminPanelProps {
  bookings: Booking[];
  onUpdateBookingStatus: (id: string, status: BookingStatus, remarks?: string, resultData?: ResultReport) => void;
  onResetDatabase: () => void;
  onLogin?: () => void;
  onLogout?: () => void;
}

export default function AdminPanel({ 
  bookings, 
  onUpdateBookingStatus, 
  onResetDatabase,
  onLogin,
  onLogout
}: AdminPanelProps) {
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [remarks, setRemarks] = useState('');
  const [showRejectForm, setShowRejectForm] = useState(false);
  const [showResultForm, setShowResultForm] = useState(false);

  // Admin Security States
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('bise_larkana_admin_logged_in_2026') === 'true';
  });
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Search/Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  // Custom marks builder fields for result publication
  const [fatherName, setFatherName] = useState('');
  const [schoolName, setSchoolName] = useState('Cadet College Larkana');
  const [subjectMarksList, setSubjectMarksList] = useState<Array<{ name: string; maxMarks: number; obtainedMarks: number }>>(
    DEFAULT_SUBJECTS_LIST.map(s => ({ name: s.name, maxMarks: s.maxMarks, obtainedMarks: Math.floor(s.maxMarks * 0.8) }))
  );

  // Statistics calculations
  const totalBookings = bookings.length;
  const pendingCount = bookings.filter(b => b.status === 'Pending Verification').length;
  const approvedCount = bookings.filter(b => b.status === 'Payment Verified' || b.status === 'Result Booked (Awaiting Announcement)').length;
  const releasedCount = bookings.filter(b => b.status === 'Result Released').length;
  const rejectedCount = bookings.filter(b => b.status === 'Rejected').length;
  const totalIncome = (approvedCount + releasedCount) * 20;

  // Filter bookings
  const filteredBookings = bookings.filter(b => {
    const matchesSearch = b.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          b.rollNumber.includes(searchTerm) || 
                          b.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          b.transactionId.includes(searchTerm);
    
    if (statusFilter === 'ALL') return matchesSearch;
    if (statusFilter === 'PENDING') return matchesSearch && b.status === 'Pending Verification';
    if (statusFilter === 'APPROVED') return matchesSearch && (b.status === 'Payment Verified' || b.status === 'Result Booked (Awaiting Announcement)');
    if (statusFilter === 'RELEASED') return matchesSearch && b.status === 'Result Released';
    if (statusFilter === 'REJECTED') return matchesSearch && b.status === 'Rejected';
    return matchesSearch;
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setIsSubmitting(true);

    // Simulate verification delay for realistic board authentication feedback
    setTimeout(() => {
      const emailLower = loginEmail.trim().toLowerCase();
      const isEmail1 = emailLower === 'murtaza9t4@gmail.com';
      const isEmail2 = emailLower === 'biselarkhana019@gmail.com';
      const isPass1 = loginPassword === 'murtaza681@';
      const isPass2 = loginPassword === 'bise786@';

      const emailMatch = isEmail1 || isEmail2;
      const passMatch = (isEmail1 && isPass1) || (isEmail2 && isPass2);

      if (emailMatch && passMatch) {
        setIsLoggedIn(true);
        localStorage.setItem('bise_larkana_admin_logged_in_2026', 'true');
        setLoginEmail('');
        setLoginPassword('');
        onLogin?.();
      } else {
        if (!emailMatch && !passMatch) {
          setLoginError('Incorrect administration email and security password.');
        } else if (!emailMatch) {
          setLoginError('Invalid Administrator Email address.');
        } else {
          setLoginError('Incorrect Terminal Access Password.');
        }
      }
      setIsSubmitting(false);
    }, 500);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('bise_larkana_admin_logged_in_2026');
    onLogout?.();
  };

  const handleApprovePayment = (id: string) => {
    onUpdateBookingStatus(id, 'Result Booked (Awaiting Announcement)', 'JazzCash Rs. 20 payment matching success.');
    setSelectedBooking(null);
    setRemarks('');
    setShowRejectForm(false);
  };

  const handleRejectPayment = (e: React.FormEvent, id: string) => {
    e.preventDefault();
    if (!remarks.trim()) return;
    onUpdateBookingStatus(id, 'Rejected', remarks.trim());
    setSelectedBooking(null);
    setRemarks('');
    setShowRejectForm(false);
  };

  // Autocomplete student details & grades
  const handleAutoFillMarks = (level: 'High' | 'Average' | 'Low') => {
    const multipliers = { High: 0.9, Average: 0.72, Low: 0.42 };
    const mult = multipliers[level];
    
    const updated = subjectMarksList.map(s => {
      const marks = Math.floor(s.maxMarks * (mult + (Math.random() * 0.08 - 0.04)));
      return {
        ...s,
        obtainedMarks: Math.min(s.maxMarks, Math.max(0, marks))
      };
    });
    setSubjectMarksList(updated);
  };

  // Generate Letter Grade according to Sindh Board criteria
  const calculateGrade = (obtained: number, max: number) => {
    const pct = (obtained / max) * 100;
    if (pct >= 80) return 'A1';
    if (pct >= 70) return 'A';
    if (pct >= 60) return 'B';
    if (pct >= 50) return 'C';
    if (pct >= 40) return 'D';
    if (pct >= 33) return 'E';
    return 'F';
  };

  const handlePublishResultSubmit = (e: React.FormEvent, booking: Booking) => {
    e.preventDefault();

    let totalMax = 0;
    let totalObtained = 0;

    const subjects: SubjectMarks[] = subjectMarksList.map(s => {
      totalMax += s.maxMarks;
      totalObtained += s.obtainedMarks;
      return {
        name: s.name,
        maxMarks: s.maxMarks,
        obtainedMarks: s.obtainedMarks,
        grade: calculateGrade(s.obtainedMarks, s.maxMarks)
      };
    });

    const overallPct = (totalObtained / totalMax) * 100;
    let overallGrade = 'F';
    if (overallPct >= 80) overallGrade = 'A1';
    else if (overallPct >= 70) overallGrade = 'A';
    else if (overallPct >= 60) overallGrade = 'B';
    else if (overallPct >= 50) overallGrade = 'C';
    else if (overallPct >= 40) overallGrade = 'D';
    else if (overallPct >= 33) overallGrade = 'E';

    const hasFailedAny = subjects.some(s => s.obtainedMarks < (s.maxMarks * 0.33));

    const resultReport: ResultReport = {
      rollNumber: booking.rollNumber,
      studentClass: booking.studentClass,
      studentName: booking.fullName,
      fatherName: fatherName.trim() || 'Ghulam Ali Abro',
      schoolName: schoolName.trim() || 'Govt. Pilot Higher Secondary School, Larkana',
      subjects,
      totalMax,
      totalObtained,
      overallGrade: hasFailedAny ? 'F' : overallGrade,
      resultStatus: hasFailedAny ? 'FAIL' : 'PASS',
      announcedAt: new Date().toISOString()
    };

    onUpdateBookingStatus(booking.id, 'Result Released', 'DMC report has been compiled and officially published on the board portal.', resultReport);
    setSelectedBooking(null);
    setShowResultForm(false);
  };

  if (!isLoggedIn) {
    return (
      <div className="max-w-md mx-auto my-8 sm:my-14 px-4">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden"
        >
          {/* Top Brand Stripe */}
          <div className="h-1.5 bg-emerald-600 w-full"></div>

          <div className="p-6 sm:p-8 space-y-6">
            
            {/* Crest Logo */}
            <div className="flex flex-col items-center text-center">
              <div className="bg-slate-100 p-1.5 rounded-2xl border border-slate-200/60 shadow-sm shrink-0 mb-4">
                <img 
                  src={logoUrl} 
                  alt="BISE Larkana Crest" 
                  className="w-16 h-16 rounded-2xl object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-[10px] font-extrabold tracking-widest text-emerald-600 uppercase">
                Government of Sindh
              </span>
              <h2 className="text-xl font-black text-slate-800 tracking-tight mt-1">
                Security Access Lock
              </h2>
              <p className="text-slate-500 text-xs mt-1.5 leading-relaxed max-w-sm">
                Authorized Board personnel only. Please verify your exam administrator credentials to manage pre-registrations and publish student grades.
              </p>
            </div>

            {/* Error Notification */}
            {loginError && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="bg-red-50 border border-red-200 text-red-800 p-3 rounded-xl flex items-start gap-2.5 text-xs"
              >
                <AlertCircle className="w-4.5 h-4.5 shrink-0 text-red-600 mt-0.5" />
                <span className="font-semibold leading-tight">{loginError}</span>
              </motion.div>
            )}

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-4">
              
              {/* Email */}
              <div className="space-y-1.5">
                <label htmlFor="admin-email" className="block text-xs font-bold text-slate-600 uppercase tracking-wide">
                  Admin Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    id="admin-email"
                    type="email"
                    required
                    autoFocus
                    placeholder="E.g. murtaza9t4@gmail.com"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-xs text-slate-800 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all font-medium"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="admin-password" className="block text-xs font-bold text-slate-600 uppercase tracking-wide">
                    Terminal Password
                  </label>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="Enter security password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full pl-10 pr-10 py-2.5 border border-slate-200 rounded-xl text-xs text-slate-800 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-xl text-xs transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed mt-2"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Authenticating Credentials...</span>
                  </>
                ) : (
                  <>
                    <Key className="w-4 h-4" />
                    <span>Unlock Admin Terminal</span>
                  </>
                )}
              </button>

            </form>

            {/* Security Notice */}
            <div className="pt-4 border-t border-slate-100 text-center space-y-1">
              <p className="text-[10px] text-slate-400 font-medium">
                System: <span className="font-semibold text-slate-500">Larkana-HQ-Prod-V2</span>
              </p>
              <p className="text-[9px] text-slate-400 leading-normal">
                All connection attempts are securely logged. Unauthorized usage is subject to prosecution under PECA 2016 Sindh Cyber Law.
              </p>
            </div>

          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      
      {/* Authorized Session Active Bar */}
      <motion.div 
        initial={{ opacity: 0, y: -5 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-slate-900 text-slate-200 px-4 py-3 sm:px-6 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-md"
      >
        <div className="flex items-center gap-3">
          <div className="bg-emerald-500/10 p-1.5 rounded-lg border border-emerald-500/20 text-emerald-400">
            <Unlock className="w-4 h-4" />
          </div>
          <div className="text-center sm:text-left">
            <span className="text-[9px] uppercase tracking-wider font-extrabold text-slate-400 block">Authorized Admin Session</span>
            <span className="text-xs font-bold text-white font-mono">murtaza9t4@gmail.com</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide mr-1.5">Active</span>
          
          <button
            onClick={handleLogout}
            className="bg-slate-800 hover:bg-slate-700 hover:text-white text-slate-300 text-xs font-semibold py-1.5 px-3 rounded-xl flex items-center gap-2 transition-all cursor-pointer border border-slate-700/60"
          >
            <LogOut className="w-3.5 h-3.5" />
            Lock Session
          </button>
        </div>
      </motion.div>

      
      {/* SECTION A: STATISTICS */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {/* Stat 1 */}
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-indigo-50 text-indigo-700 shrink-0">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-gray-400 block uppercase font-bold tracking-wider">Total Booked</span>
            <span id="stat-total" className="text-lg font-bold text-gray-900 font-mono">{totalBookings}</span>
          </div>
        </div>

        {/* Stat 2 */}
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-amber-50 text-amber-700 shrink-0">
            <Clock className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <span className="text-[10px] text-gray-400 block uppercase font-bold tracking-wider">Pending</span>
            <span id="stat-pending" className="text-lg font-bold text-gray-900 font-mono">{pendingCount}</span>
          </div>
        </div>

        {/* Stat 3 */}
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-700 shrink-0">
            <CheckCircle className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-gray-400 block uppercase font-bold tracking-wider">Pre-registered</span>
            <span id="stat-approved" className="text-lg font-bold text-gray-900 font-mono">{approvedCount}</span>
          </div>
        </div>

        {/* Stat 4 */}
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-blue-50 text-blue-700 shrink-0">
            <FileCheck2 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-gray-400 block uppercase font-bold tracking-wider">Released</span>
            <span id="stat-released" className="text-lg font-bold text-gray-900 font-mono">{releasedCount}</span>
          </div>
        </div>

        {/* Stat 5 (Revenue) */}
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3 col-span-2 md:col-span-1">
          <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-700 shrink-0">
            <DollarSign className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-gray-400 block uppercase font-bold tracking-wider">Total Income</span>
            <span id="stat-revenue" className="text-lg font-bold text-emerald-800 font-mono">Rs. {totalIncome}</span>
          </div>
        </div>
      </div>

      {/* SECTION B: SUBMISSION CONTROLLER GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left pane: Bookings Registry List */}
        <div className="lg:col-span-7 bg-white rounded-xl shadow-md border border-gray-100 p-4 sm:p-6 space-y-4">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-gray-100">
            <div>
              <h3 className="font-bold text-gray-800 text-base">Registrations Registry</h3>
              <p className="text-xs text-gray-400">View and approve candidate result pre-registrations</p>
            </div>

            <button
              onClick={onResetDatabase}
              className="text-xs text-red-600 bg-red-50 hover:bg-red-100 py-1.5 px-3 rounded-lg font-semibold cursor-pointer transition-colors self-start sm:self-center"
            >
              Clear Database
            </button>
          </div>

          {/* Filters Bar */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <Search className="w-4 h-4" />
              </div>
              <input
                type="text"
                placeholder="Search Name, Roll, TID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 w-full py-2 border border-gray-200 rounded-lg text-xs text-gray-800 bg-white"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border border-gray-200 rounded-lg text-xs px-3 py-2 bg-white text-gray-700 cursor-pointer"
            >
              <option value="ALL">All Statuses</option>
              <option value="PENDING">Pending Approval</option>
              <option value="APPROVED">Pre-registered</option>
              <option value="RELEASED">Results Released</option>
              <option value="REJECTED">Rejected</option>
            </select>
          </div>

          {/* List */}
          <div className="divide-y divide-gray-100 max-h-[500px] overflow-y-auto pr-1">
            {filteredBookings.length > 0 ? (
              filteredBookings.map((bk) => (
                <div 
                  key={bk.id}
                  onClick={() => {
                    setSelectedBooking(bk);
                    setShowRejectForm(false);
                    setShowResultForm(false);
                    // Prepopulate marks fields if booking selected
                    setFatherName('');
                  }}
                  className={`py-3 px-3 rounded-lg flex items-center justify-between gap-4 cursor-pointer transition-colors ${
                    selectedBooking?.id === bk.id 
                      ? 'bg-emerald-50/70 border border-emerald-100' 
                      : 'hover:bg-gray-50/50'
                  }`}
                >
                  <div className="space-y-0.5 truncate">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-gray-900 text-xs sm:text-sm truncate">
                        {bk.fullName}
                      </span>
                      <span className="bg-emerald-100 text-emerald-800 text-[9px] font-bold px-1 py-0.5 rounded">
                        {bk.studentClass} Class
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-[10px] sm:text-xs text-gray-400 font-mono">
                      <span>Roll: <strong>{bk.rollNumber}</strong></span>
                      <span>TID: <strong>{bk.transactionId}</strong></span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      bk.status === 'Pending Verification' ? 'bg-amber-100 text-amber-800' :
                      bk.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                      bk.status === 'Result Released' ? 'bg-blue-100 text-blue-800' :
                      'bg-emerald-100 text-emerald-800'
                    }`}>
                      {bk.status === 'Pending Verification' ? 'Pending' :
                       bk.status === 'Rejected' ? 'Rejected' :
                       bk.status === 'Result Released' ? 'Released' : 'Approved'}
                    </span>
                    <ArrowRight className="w-4 h-4 text-gray-300" />
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 text-gray-400">
                <AlertCircle className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                <p className="text-xs">No matching pre-registrations found.</p>
              </div>
            )}
          </div>

        </div>

        {/* Right pane: Action & Details Inspector */}
        <div className="lg:col-span-5 bg-white rounded-xl shadow-md border border-gray-100 p-6">
          {selectedBooking ? (
            <div className="space-y-6">
              
              {/* Header Info */}
              <div>
                <span className="text-[10px] uppercase font-bold text-emerald-800 tracking-widest font-mono">
                  Candidate Detail Inspector
                </span>
                <h3 id="inspect-name" className="text-lg font-black text-gray-900 font-sans mt-0.5 leading-tight">
                  {selectedBooking.fullName}
                </h3>
                <p className="text-xs text-gray-400 mt-1">Roll Number: <strong>{selectedBooking.rollNumber}</strong> | Class: <strong>{selectedBooking.studentClass} Class</strong></p>
              </div>

              {/* Transaction details box */}
              <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 space-y-3 text-xs">
                <div className="grid grid-cols-2 gap-y-2 gap-x-4">
                  <div>
                    <span className="text-gray-400 block text-[9px] uppercase">JazzCash TID:</span>
                    <span id="inspect-tid" className="font-mono font-bold text-gray-800 text-xs">{selectedBooking.transactionId}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[9px] uppercase">Notification Cell:</span>
                    <span className="font-mono font-bold text-gray-800 text-xs">{selectedBooking.phoneNumber}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[9px] uppercase">Paid Amount:</span>
                    <span className="font-bold text-emerald-800 text-xs">Rs. 20.00</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[9px] uppercase">Submission Date:</span>
                    <span className="font-mono text-gray-700">{new Date(selectedBooking.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              {/* Uploaded Payment Receipt Screenshot Display */}
              <div>
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-2">
                  Uploaded Payment Screenshot Proof:
                </span>
                {selectedBooking.screenshotUrl ? (
                  <div className="border border-gray-200 rounded-lg p-2 bg-gray-50 max-h-56 overflow-hidden flex justify-center shadow-inner">
                    <img 
                      src={selectedBooking.screenshotUrl} 
                      alt="Candidate Payment Screenshot" 
                      className="max-h-52 object-contain rounded"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-gray-200 rounded-lg py-12 px-4 text-center bg-gray-50 text-gray-400">
                    <AlertCircle className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                    <p className="text-xs font-semibold">Pre-seeded simulation record</p>
                    <p className="text-[10px] text-gray-400 mt-1">No custom screenshot was uploaded for this mock data.</p>
                  </div>
                )}
              </div>

              {/* Action Buttons Section */}
              <div className="pt-2 border-t border-gray-100 space-y-4">
                
                {selectedBooking.status === 'Pending Verification' && !showRejectForm && (
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      id="btn-approve-payment"
                      onClick={() => handleApprovePayment(selectedBooking.id)}
                      className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-2.5 px-3 rounded-lg text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <UserCheck className="w-4 h-4" />
                      Approve Payment
                    </button>
                    <button
                      onClick={() => {
                        setShowRejectForm(true);
                        setRemarks('');
                      }}
                      className="border border-red-200 hover:bg-red-50 text-red-700 font-bold py-2.5 px-3 rounded-lg text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <XCircle className="w-4 h-4" />
                      Reject Payment
                    </button>
                  </div>
                )}

                {/* Reject Form */}
                {showRejectForm && (
                  <form onSubmit={(e) => handleRejectPayment(e, selectedBooking.id)} className="space-y-3 bg-red-50/50 p-4 border border-red-200/50 rounded-xl">
                    <div className="flex items-center gap-2 text-red-800">
                      <AlertCircle className="w-4.5 h-4.5 shrink-0" />
                      <h4 className="font-bold text-xs">Enter Rejection Reason</h4>
                    </div>
                    <textarea
                      placeholder="E.g. TID ghalt hai ya payment screenshot wazeh nahi hai..."
                      required
                      value={remarks}
                      onChange={(e) => setRemarks(e.target.value)}
                      className="w-full text-xs p-2 border border-red-200 rounded-lg focus:ring-1 focus:ring-red-400 text-gray-800 bg-white"
                      rows={2}
                    />
                    <div className="flex gap-2 justify-end">
                      <button
                        type="button"
                        onClick={() => setShowRejectForm(false)}
                        className="px-3 py-1.5 border border-gray-200 rounded text-[11px] font-semibold text-gray-500 hover:bg-white"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="bg-red-700 hover:bg-red-800 text-white font-bold px-3 py-1.5 rounded text-[11px] transition-colors"
                      >
                        Reject Request
                      </button>
                    </div>
                  </form>
                )}

                {/* Action Form for Approved Booking: RELEASE RESULT GRADE SHEET */}
                {(selectedBooking.status === 'Payment Verified' || selectedBooking.status === 'Result Booked (Awaiting Announcement)') && !showResultForm && (
                  <div className="space-y-2">
                    <div className="bg-emerald-50 border border-emerald-100 p-3.5 rounded-lg text-emerald-900 text-xs flex gap-2">
                      <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold">Payment is Verified!</p>
                        <p className="text-[10px] text-emerald-800 mt-0.5">The candidate is registered. You can now compile and officially release their grade marks report below.</p>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => {
                        setShowResultForm(true);
                        setFatherName('');
                        setSchoolName('Govt. Pilot Higher Secondary School, Larkana');
                      }}
                      className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 px-4 rounded-xl text-xs transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Award className="w-4.5 h-4.5" />
                      Compile & Release DMC (Result Sheet)
                    </button>
                  </div>
                )}

                {/* Compile Result Form */}
                {showResultForm && (
                  <form 
                    onSubmit={(e) => handlePublishResultSubmit(e, selectedBooking)}
                    className="space-y-4 bg-blue-50/50 p-4 border border-blue-200/50 rounded-xl"
                  >
                    <div className="flex items-center gap-2 text-blue-900 border-b border-blue-200/40 pb-2">
                      <Sparkles className="w-5 h-5 text-amber-500" />
                      <h4 className="font-extrabold text-xs uppercase tracking-wider">Compile 2026 DMC Marks</h4>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Father Name</label>
                        <input
                          type="text"
                          placeholder="E.g. Abdul Ghafoor"
                          value={fatherName}
                          onChange={(e) => setFatherName(e.target.value)}
                          className="w-full p-2 border border-gray-200 rounded bg-white text-gray-800 font-medium"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">School Name</label>
                        <input
                          type="text"
                          placeholder="E.g. Cadet College Larkana"
                          value={schoolName}
                          onChange={(e) => setSchoolName(e.target.value)}
                          className="w-full p-2 border border-gray-200 rounded bg-white text-gray-800 font-medium"
                          required
                        />
                      </div>
                    </div>

                    {/* Auto generation utilities */}
                    <div className="flex items-center justify-between bg-white border border-gray-200 p-2 rounded text-[10px]">
                      <span className="font-bold text-gray-500 uppercase tracking-wide">Quick Auto-fill Marks:</span>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => handleAutoFillMarks('High')}
                          className="bg-emerald-100 hover:bg-emerald-200 text-emerald-800 font-extrabold px-2 py-1 rounded"
                        >
                          Grade A1/A
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAutoFillMarks('Average')}
                          className="bg-amber-100 hover:bg-amber-200 text-amber-800 font-extrabold px-2 py-1 rounded"
                        >
                          Grade B/C
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAutoFillMarks('Low')}
                          className="bg-red-100 hover:bg-red-200 text-red-800 font-extrabold px-2 py-1 rounded"
                        >
                          Failing
                        </button>
                      </div>
                    </div>

                    {/* Subject marks listing */}
                    <div className="space-y-2.5 max-h-[180px] overflow-y-auto pr-1">
                      <span className="text-[10px] font-bold text-gray-400 block uppercase">Enter obtained marks for 8 subjects</span>
                      
                      {subjectMarksList.map((subj, sIdx) => (
                        <div key={sIdx} className="flex items-center justify-between gap-3 text-xs bg-white p-2 rounded border border-gray-100">
                          <span className="font-semibold text-gray-700 truncate max-w-[150px]">{subj.name}</span>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <input
                              type="number"
                              min={0}
                              max={subj.maxMarks}
                              value={subj.obtainedMarks}
                              onChange={(e) => {
                                const val = Math.min(subj.maxMarks, Math.max(0, parseInt(e.target.value) || 0));
                                const updated = [...subjectMarksList];
                                updated[sIdx].obtainedMarks = val;
                                setSubjectMarksList(updated);
                              }}
                              className="w-14 text-center font-bold border border-gray-200 rounded p-1 bg-gray-50 text-gray-800"
                            />
                            <span className="text-gray-400">/ {subj.maxMarks}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-2 pt-2 border-t border-blue-200/40">
                      <button
                        type="button"
                        onClick={() => setShowResultForm(false)}
                        className="flex-1 border border-gray-200 hover:bg-gray-100 text-gray-700 font-bold py-2 rounded text-xs transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="flex-1 bg-blue-700 hover:bg-blue-800 text-white font-bold py-2 rounded text-xs transition-colors shadow-md flex items-center justify-center gap-1.5"
                      >
                        <FileCheck2 className="w-4 h-4" />
                        Announce Results
                      </button>
                    </div>

                  </form>
                )}

                {/* If already released */}
                {selectedBooking.status === 'Result Released' && (
                  <div className="space-y-3">
                    <div className="bg-blue-50 border border-blue-100 p-3.5 rounded-lg text-blue-900 text-xs flex gap-2">
                      <FileCheck2 className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold">Official DMC Released!</p>
                        <p className="text-[10px] text-blue-800 mt-0.5">The marksheet has been finalized. The candidate can now view their report on the main page using Roll Number: {selectedBooking.rollNumber}</p>
                      </div>
                    </div>
                  </div>
                )}

              </div>

            </div>
          ) : (
            <div className="text-center py-24 text-gray-400 space-y-3">
              <Database className="w-12 h-12 text-gray-300 mx-auto" />
              <div>
                <h4 className="font-bold text-gray-700">No Booking Selected</h4>
                <p className="text-xs">Click on any candidate registration record on the left to inspect, approve, or compile exam results.</p>
              </div>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
