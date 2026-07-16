import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import BookingForm from './components/BookingForm';
import StatusChecker from './components/StatusChecker';
import AdminPanel from './components/AdminPanel';
import { Booking, BookingStatus, ResultReport, StudentClass } from './types';
import { HelpCircle, Phone, Mail, MapPin, Sparkles, Database, FileText } from 'lucide-react';
import bannerUrl from './assets/images/board_banner_1784168295857.jpg';

export default function App() {
  const [activeTab, setActiveTab] = useState<'book' | 'status' | 'admin'>('book');
  const [bookings, setBookings] = useState<Booking[]>([]);
  
  const [showAdminTab, setShowAdminTab] = useState(() => {
    return localStorage.getItem('bise_larkana_admin_logged_in_2026') === 'true';
  });

  const handleToggleAdminTab = () => {
    setShowAdminTab(true);
    setActiveTab('admin');
  };
  
  // States for search transfer
  const [searchRoll, setSearchRoll] = useState('');
  const [searchClass, setSearchClass] = useState<StudentClass>('10th');

  // Load bookings from localStorage
  useEffect(() => {
    const local = localStorage.getItem('bise_larkana_bookings_2026');
    if (local) {
      try {
        setBookings(JSON.parse(local));
      } catch (err) {
        setBookings([]);
      }
    } else {
      setBookings([]);
      localStorage.setItem('bise_larkana_bookings_2026', JSON.stringify([]));
    }
  }, []);

  // Save bookings to localStorage
  const saveBookings = (newBookings: Booking[]) => {
    setBookings(newBookings);
    localStorage.setItem('bise_larkana_bookings_2026', JSON.stringify(newBookings));
  };

  const handleAddBooking = (newBooking: Booking) => {
    const updated = [newBooking, ...bookings];
    saveBookings(updated);
  };

  const handleViewBooking = (rollNum: string, studentClass: StudentClass) => {
    setSearchRoll(rollNum);
    setSearchClass(studentClass);
    setActiveTab('status');
  };

  const handleUpdateStatus = (id: string, status: BookingStatus, remarks?: string, resultData?: ResultReport) => {
    const updated = bookings.map(b => {
      if (b.id === id) {
        return {
          ...b,
          status,
          statusRemarks: remarks || b.statusRemarks,
          resultData: resultData || b.resultData
        };
      }
      return b;
    });
    saveBookings(updated);
  };

  const handleResetDatabase = () => {
    if (window.confirm('Are you sure you want to clear all student registration records from the database? This action is permanent.')) {
      saveBookings([]);
      setSearchRoll('');
    }
  };

  return (
    <div className="min-h-screen bg-[#f3f6f4] text-gray-900 flex flex-col font-sans selection:bg-emerald-600 selection:text-white">
      
      {/* HEADER NAVBAR */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          if (tab !== 'status') {
            // clear deep linked searches
            setSearchRoll('');
          }
        }} 
        isAdminMode={bookings.some(b => b.status === 'Pending Verification')}
        showAdminTab={showAdminTab}
        onToggleAdminTab={handleToggleAdminTab}
      />

      {/* HERO HERO SECTION / BANNER */}
      <section className="relative h-44 sm:h-56 bg-emerald-950 text-white overflow-hidden flex items-center justify-center">
        {/* Elegant generated background */}
        <img 
          src={bannerUrl} 
          alt="Larkana Board Academic Banner" 
          className="absolute inset-0 w-full h-full object-cover opacity-55 scale-[1.01]"
          referrerPolicy="no-referrer"
        />
        
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/70 to-emerald-950/20"></div>

        <div className="relative z-10 text-center max-w-4xl px-4 space-y-2">
          <span className="inline-flex items-center gap-1 bg-amber-400 text-emerald-950 text-xs font-black uppercase px-3 py-1 rounded-full shadow-inner tracking-widest animate-bounce">
            <Sparkles className="w-3 h-3 fill-current" />
            Active Session 2026
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight font-sans text-white drop-shadow-md">
            {activeTab === 'book' ? 'Result Pre-Registration & SMS Alerts' : 
             activeTab === 'status' ? 'Online Detailed Marks Sheet (DMC) Checker' : 
             'Registrar & Exam Office Terminal'}
          </h2>
          <p className="text-xs sm:text-sm text-emerald-200 font-medium max-w-2xl mx-auto drop-shadow-sm leading-relaxed">
            {activeTab === 'book' ? 'Securely book your annual exam gradesheet in advance. Enter your roll number, upload JazzCash screenshot, and receive live results notifications instantly.' :
             activeTab === 'status' ? 'Enter candidate details to check processing status, verify payment slips, or print/download official watermarked detailed grade cards.' :
             'Board administrators section: Approve pending payments, confirm transaction ID (TID), and compile/announce secondary school results.'}
          </p>
        </div>
      </section>

      {/* MAIN CONTAINER CONTENT AREA */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 sm:px-6 lg:px-8 relative z-20">
        {activeTab === 'book' && (
          <BookingForm 
            onAddBooking={handleAddBooking} 
            onViewBooking={handleViewBooking} 
          />
        )}
        
        {activeTab === 'status' && (
          <StatusChecker 
            bookings={bookings} 
            initialRoll={searchRoll} 
            initialClass={searchClass} 
          />
        )}

        {activeTab === 'admin' && (
          <AdminPanel 
            bookings={bookings} 
            onUpdateBookingStatus={handleUpdateStatus} 
            onResetDatabase={handleResetDatabase} 
            onLogin={() => {
              setShowAdminTab(true);
            }}
            onLogout={() => {
              setShowAdminTab(false);
              setActiveTab('book');
            }}
          />
        )}
      </main>

      {/* FOOTER BAR */}
      <footer className="bg-emerald-950 border-t border-emerald-900 text-emerald-100 py-10 mt-12 no-print relative overflow-hidden">
        
        {/* Subtle decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-900/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10 text-sm">
          
          {/* Col 1: About the board */}
          <div className="space-y-3">
            <h4 className="text-white font-extrabold text-sm tracking-wide uppercase border-b border-emerald-800 pb-2">
              BISE Larkana Board Office
            </h4>
            <p className="text-xs text-emerald-300 leading-relaxed">
              The Board of Intermediate and Secondary Education, Larkana has been serving Sindh province since its establishment, maintaining academic integrity across Larkana, Kamber Shahdadkot, Shikarpur, Jacobabad, and Kashmore districts.
            </p>
            <div className="flex items-start gap-2.5 text-xs text-emerald-400">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-amber-500" />
              <span>Board Office, Airport Road, Larkana, Sindh, Pakistan</span>
            </div>
          </div>

          {/* Col 2: Services / Help */}
          <div className="space-y-3">
            <h4 className="text-white font-extrabold text-sm tracking-wide uppercase border-b border-emerald-800 pb-2">
              Student Information Services
            </h4>
            <div className="space-y-2 text-xs">
              <p>For helpline queries related to results bookings or failed SMS deliveries, contact our IT department:</p>
              <div className="flex items-center gap-2 text-emerald-300">
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                <span>+92 309 8478577 (JazzCash support)</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-300">
                <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                <span>support@biselarkana.edu.pk</span>
              </div>
            </div>
          </div>

          {/* Col 3: Disclaimer */}
          <div className="space-y-3">
            <h4 className="text-white font-extrabold text-sm tracking-wide uppercase border-b border-emerald-800 pb-2">
              Pre-Registration Rules
            </h4>
            <ul className="list-disc pl-4 space-y-1 text-xs text-emerald-300 leading-relaxed">
              <li>Fees are non-refundable once transaction ID (TID) is verified.</li>
              <li>Dual registrations with same roll number and class group are merged automatically.</li>
              <li>Fake/modified payment screenshots lead to permanent roll-number blacklisting.</li>
            </ul>
          </div>

        </div>

        {/* Legal copyright banner */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-6 border-t border-emerald-900 text-center text-xs text-emerald-400 font-mono">
          <p>© 2026 Board of Intermediate & Secondary Education, Larkana. All Rights Reserved. Powered by Sindh IT Board (SITB).</p>
          <p className="mt-1 text-[10px] text-emerald-500 opacity-60">This is an active simulated portal designed for the 2026 examinations.</p>
        </div>

      </footer>

    </div>
  );
}
