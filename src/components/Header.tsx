import React from 'react';
import { Award, BookOpen, ShieldAlert, CheckCircle, Database, AlertCircle } from 'lucide-react';
import logoUrl from '../assets/images/bise_larkana_logo_1784168280750.jpg';

interface HeaderProps {
  activeTab: 'book' | 'status' | 'admin';
  setActiveTab: (tab: 'book' | 'status' | 'admin') => void;
  isAdminMode: boolean;
  showAdminTab: boolean;
  onToggleAdminTab: () => void;
}

export default function Header({ 
  activeTab, 
  setActiveTab, 
  isAdminMode, 
  showAdminTab, 
  onToggleAdminTab 
}: HeaderProps) {
  return (
    <header id="app-header" className="bg-white border-b border-slate-200 relative overflow-hidden">
      {/* Decorative top brand band */}
      <div className="h-1 bg-emerald-600 w-full"></div>

      <div className="max-w-7xl mx-auto px-4 py-5 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 relative z-10">
        
        {/* Board Crest and Name */}
        <div className="flex items-center gap-3.5 text-center md:text-left flex-col sm:flex-row">
          <div className="bg-slate-100 p-0.5 rounded-xl border border-slate-200 shadow-sm shrink-0">
            <img 
              src={logoUrl} 
              alt="BISE Larkana Crest" 
              className="w-14 h-14 rounded-xl object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <div className="flex flex-col">
              <span 
                onClick={onToggleAdminTab}
                className="text-[10px] font-extrabold tracking-widest text-emerald-600 uppercase cursor-pointer select-none hover:text-emerald-800 transition-colors py-0.5"
                title="Admin Access Gateway"
              >
                Government of Sindh
              </span>
              <h1 className="text-lg sm:text-xl font-black tracking-tight text-slate-800 font-sans">
                Board of Intermediate & Secondary Education, Larkana
              </h1>
              <p className="text-slate-500 text-xs mt-0.5 font-medium">
                Online Pre-Registration & Results Booking Portal 2026
              </p>
            </div>
          </div>
        </div>

        {/* Action Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-2 md:mt-0">
          <button
            id="tab-book"
            onClick={() => setActiveTab('book')}
            className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 flex items-center gap-2 cursor-pointer border ${
              activeTab === 'book'
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm shadow-emerald-100'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Book Result
          </button>
          
          <button
            id="tab-status"
            onClick={() => setActiveTab('status')}
            className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 flex items-center gap-2 cursor-pointer border ${
              activeTab === 'status'
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm shadow-emerald-100'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            Check Result Status
          </button>
        </div>
      </div>
      
      {/* Informative ticker / announcement banner */}
      <div className="bg-slate-50 text-slate-600 border-t border-slate-200 py-2 px-4 text-center text-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 flex-wrap">
          <span className="bg-emerald-100 text-emerald-800 text-[9px] font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wider">
            Notice
          </span>
          <span className="font-medium text-slate-600">
            9th & 10th Class Annual Examination 2026 pre-registration is open. Standard service charge is <strong className="text-slate-800">Rs. 20</strong> via JazzCash only.
          </span>
        </div>
      </div>
    </header>
  );
}
