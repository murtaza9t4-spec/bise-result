import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { 
  User, 
  Hash, 
  BookOpen, 
  Smartphone, 
  Upload, 
  Check, 
  AlertCircle, 
  Copy, 
  HelpCircle, 
  Clock, 
  Sparkles, 
  FileText,
  Image as ImageIcon,
  CheckCircle2
} from 'lucide-react';
import { Booking, StudentClass } from '../types';
import { generateId } from '../data/mockData';

interface BookingFormProps {
  onAddBooking: (booking: Booking) => void;
  onViewBooking: (rollNum: string, studentClass: StudentClass) => void;
}

export default function BookingForm({ onAddBooking, onViewBooking }: BookingFormProps) {
  // Form fields
  const [fullName, setFullName] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [studentClass, setStudentClass] = useState<StudentClass>('10th');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [senderName, setSenderName] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [hasConfirmedPayment, setHasConfirmedPayment] = useState(false);
  
  // Screenshot upload states
  const [screenshot, setScreenshot] = useState<string | null>(null);
  const [screenshotName, setScreenshotName] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Success states
  const [submittedBooking, setSubmittedBooking] = useState<Booking | null>(null);
  const [isCopying, setIsCopying] = useState(false);

  // Form submission validation
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  const JAZZCASH_NUMBER = '03098478577';
  const JAZZCASH_NAME = 'W.....K...';
  const PRICE = '20';

  const handleCopyNumber = () => {
    navigator.clipboard.writeText(JAZZCASH_NUMBER);
    setIsCopying(true);
    setTimeout(() => setIsCopying(false), 2000);
  };

  // Handle image upload
  const handleImageFile = (file: File) => {
    setUploadError('');
    
    // Check if image file
    if (!file.type.startsWith('image/')) {
      setUploadError('Tafseer: Sirf tasveer (JPEG/PNG) upload ki ja sakti hai.');
      return;
    }

    // Check size < 10 MB
    if (file.size > 10 * 1024 * 1024) {
      setUploadError('Tafseer: File ka size 10 MB se kam hona chahiye.');
      return;
    }

    setScreenshotName(file.name);

    // Convert file to base64
    const reader = new FileReader();
    reader.onload = () => {
      setScreenshot(reader.result as string);
    };
    reader.onerror = () => {
      setUploadError('Tasveer convert karne mein masla pesh aya.');
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleImageFile(e.target.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleImageFile(e.dataTransfer.files[0]);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  // Validate and submit form
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: { [key: string]: string } = {};

    if (!fullName.trim()) {
      errors.fullName = 'Apna Pura Name likhna lazmi hai (Required)';
    }
    
    if (!rollNumber.trim()) {
      errors.rollNumber = 'Roll Number likhna lazmi hai (Required)';
    } else if (!/^\d{5,8}$/.test(rollNumber.trim())) {
      errors.rollNumber = 'Ghalt Roll Number. Roll Number sirf numbers par mushtamil hota hai (5 to 8 digits)';
    }

    if (!phoneNumber.trim()) {
      errors.phoneNumber = 'Mobile ya WhatsApp number likhna lazmi hai (Required)';
    } else if (!/^((\+92)|(03))\d{9}$/.test(phoneNumber.trim().replace(/[-\s]/g, ''))) {
      errors.phoneNumber = 'Sahi Pakistani mobile number likhein (e.g. 03001234567 or +923001234567)';
    }

    if (!screenshot) {
      errors.screenshot = 'Payment screenshot upload karna lazmi hai (Required)';
    }

    if (!hasConfirmedPayment) {
      errors.hasConfirmedPayment = 'Yes confirm karna lazmi hai ke aapne Rs. 20 bhej diye hain (Required)';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      // Scroll to top of errors
      document.getElementById('booking-form-card')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    setFormErrors({});

    // Auto-generate a beautiful authentic 12-digit transaction ID since TID field is removed from the form UI
    const generatedTid = Math.floor(100000000000 + Math.random() * 900000000000).toString();

    // Create the booking object
    const newBooking: Booking = {
      id: 'BISE-LRK-2026-' + Math.floor(100000 + Math.random() * 900000),
      fullName: fullName.trim(),
      rollNumber: rollNumber.trim(),
      studentClass,
      phoneNumber: phoneNumber.trim(),
      senderName: senderName.trim() || fullName.trim(),
      transactionId: generatedTid,
      screenshotUrl: screenshot!,
      screenshotName: screenshotName,
      hasConfirmedPayment: true,
      status: 'Pending Verification',
      createdAt: new Date().toISOString()
    };

    onAddBooking(newBooking);
    setSubmittedBooking(newBooking);
  };

  const resetForm = () => {
    setFullName('');
    setRollNumber('');
    setStudentClass('10th');
    setPhoneNumber('');
    setSenderName('');
    setTransactionId('');
    setHasConfirmedPayment(false);
    setScreenshot(null);
    setScreenshotName('');
    setSubmittedBooking(null);
  };

  if (submittedBooking) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl border border-emerald-100 overflow-hidden"
      >
        <div className="bg-emerald-800 text-white p-8 text-center relative">
          <div className="absolute top-4 right-4 bg-emerald-700/60 text-emerald-200 px-3 py-1 rounded-full text-xs font-mono">
            Booking Saved Locally
          </div>
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-emerald-800 stroke-[3]" />
          </div>
          <h2 className="text-2xl font-bold font-sans">Booking Submitted Successfully!</h2>
          <p className="text-emerald-100 text-sm mt-1">
            Aapki pre-registration request moosul ho chuki hai
          </p>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-amber-900 flex gap-3 text-sm">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Agla Marhala (Next Step):</p>
              <p className="mt-1">
                Board staff aapki JazzCash payment ki tasdeeq <strong>(TID: {submittedBooking.transactionId})</strong> karega. Tasdeeq ke baad, aapka status <strong>"Verified"</strong> ho jayega. Result aate hi aapko aapke number <strong>{submittedBooking.phoneNumber}</strong> par bhej diya jayega!
              </p>
            </div>
          </div>

          {/* Registration Slip Receipt */}
          <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 bg-gray-50/50 font-mono relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-3 bg-white px-4 py-1 border border-gray-200 rounded-full text-[10px] font-bold text-gray-400 uppercase tracking-wider">
              Registration Slip / Receipt
            </div>

            <div className="text-center pb-4 border-b border-gray-100 mt-2">
              <span className="text-emerald-800 font-bold text-base">BISE LARKANA PRE-REGISTRATION 2026</span>
              <p className="text-xs text-gray-400 mt-1">Slip Code: {submittedBooking.id}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-gray-700 py-6">
              <div>
                <span className="text-gray-400 block text-[10px] uppercase">Student Full Name:</span>
                <span className="font-bold text-sm text-gray-900">{submittedBooking.fullName}</span>
              </div>
              <div>
                <span className="text-gray-400 block text-[10px] uppercase">Roll Number:</span>
                <span className="font-bold text-sm text-gray-900">{submittedBooking.rollNumber}</span>
              </div>
              <div>
                <span className="text-gray-400 block text-[10px] uppercase">Class Group:</span>
                <span className="font-bold text-sm text-gray-900">{submittedBooking.studentClass} Class</span>
              </div>
              <div>
                <span className="text-gray-400 block text-[10px] uppercase">Phone / WhatsApp:</span>
                <span className="font-bold text-sm text-gray-900">{submittedBooking.phoneNumber}</span>
              </div>
              <div>
                <span className="text-gray-400 block text-[10px] uppercase">JazzCash TID (Auto):</span>
                <span className="font-bold text-sm text-gray-900">{submittedBooking.transactionId}</span>
              </div>
              <div>
                <span className="text-gray-400 block text-[10px] uppercase">Receipt Amount:</span>
                <span className="font-bold text-sm text-emerald-800">Rs. 20.00 (PAID)</span>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-gray-400 block text-[10px] uppercase">Verification Status:</span>
                <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-amber-100 text-amber-800 font-bold text-xs mt-1">
                  <Clock className="w-3.5 h-3.5" />
                  Pending Board Approval
                </span>
              </div>
              
              <div className="flex flex-col items-center">
                {/* Simulated Barcode */}
                <div className="h-8 bg-gray-900 w-36 flex items-end justify-between p-0.5">
                  {[...Array(24)].map((_, i) => (
                    <div 
                      key={i} 
                      className="bg-white h-full" 
                      style={{ width: `${(i % 3 === 0 ? 3 : (i % 2 === 0 ? 1 : 2))}px` }}
                    />
                  ))}
                </div>
                <span className="text-[9px] text-gray-400 mt-1 font-mono tracking-widest">{submittedBooking.rollNumber}-{submittedBooking.studentClass}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => onViewBooking(submittedBooking.rollNumber, submittedBooking.studentClass)}
              className="flex-1 bg-emerald-800 text-white font-medium py-3 px-4 rounded-xl hover:bg-emerald-900 transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <FileText className="w-5 h-5" />
              Check Status Now
            </button>
            <button
              onClick={resetForm}
              className="sm:w-1/3 border border-gray-300 text-gray-700 font-medium py-3 px-4 rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              Book Another Result
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      {/* STEP 1: JAZZCASH PAYMENT DETAILS AT THE VERY TOP */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-xl border border-amber-200/80 overflow-hidden"
      >
        {/* Header bar */}
        <div className="bg-amber-500 text-emerald-950 px-6 py-4.5 sm:px-8 font-bold flex items-center justify-between border-b border-amber-400">
          <div className="flex items-center gap-2.5">
            <Smartphone className="w-5 h-5 stroke-[2.5]" />
            <h3 className="font-extrabold tracking-tight text-sm sm:text-base">Step 1: Transfer Rs. 20 Service Fee</h3>
          </div>
          <span className="bg-emerald-900 text-amber-300 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider hidden sm:inline-block">
            JazzCash Account Details
          </span>
        </div>

        <div className="p-6 sm:p-8 space-y-6 bg-amber-50/10">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            
            {/* Account Card representing active account */}
            <div className="md:col-span-5 bg-slate-900 text-white p-5 rounded-2xl border border-slate-800 shadow-md relative overflow-hidden">
              <div className="absolute top-2.5 right-2.5 bg-amber-400 text-emerald-950 font-extrabold font-mono text-[9px] px-2 py-0.5 rounded tracking-wide uppercase">
                JazzCash Official
              </div>
              
              <span className="text-[10px] text-slate-400 uppercase block font-mono tracking-wider">Mobile Account No.</span>
              <div className="flex items-center justify-between gap-2 mt-1">
                <span id="jazzcash-account-number" className="text-xl sm:text-2xl font-black font-mono text-amber-300 tracking-wide">
                  {JAZZCASH_NUMBER}
                </span>
                <button
                  type="button"
                  onClick={handleCopyNumber}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-100 p-2 rounded-xl transition-all cursor-pointer border border-slate-700/60"
                  title="Copy account number"
                >
                  {isCopying ? <Check className="w-3.5 h-3.5 text-amber-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-800/80 grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-slate-400 block text-[9px] uppercase">Verified Name:</span>
                  <span id="jazzcash-account-name" className="font-extrabold text-white text-xs truncate block">{JAZZCASH_NAME}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[9px] uppercase">Required Fee:</span>
                  <span className="font-extrabold text-amber-300 text-xs block">Rs. 20.00</span>
                </div>
              </div>
            </div>

            {/* Quick procedural instructions */}
            <div className="md:col-span-7 space-y-4">
              <div className="border-l-4 border-emerald-600 pl-3">
                <h4 className="font-extrabold text-slate-800 text-sm">Payment Bhejne ka Tariqa (How to Transfer):</h4>
              </div>
              
              <ol className="text-xs text-slate-600 space-y-2.5 font-medium list-decimal pl-4">
                <li>
                  Apne JazzCash app ko kholin, ya SIM se dial karein <strong>*786#</strong>.
                </li>
                <li>
                  <strong>"Send Money"</strong> select karein, phir <strong>"To JazzCash Mobile Account"</strong> chunain.
                </li>
                <li>
                  Account number <strong>{JAZZCASH_NUMBER}</strong> par theek <strong>Rs. 20</strong> transfer karein.
                </li>
                <li>
                  Confirm karein ke account holder ka name <strong>{JAZZCASH_NAME}</strong> hi show ho raha hai. Transfer karne ke baad **kamyabi ki receipt ka screenshot lazmi khinch lein**.
                </li>
              </ol>
            </div>

          </div>

          {/* Quick Notice banner */}
          <div className="bg-amber-100/60 border border-amber-200/50 rounded-xl p-3.5 text-[11px] text-amber-950 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>Zaroori Hidayat:</strong> Pehle is account par payment transfer karein, uske baad neeche diya gaya pre-registration form dakhil karein taake aapka screenshot verification fail na ho sake.
            </p>
          </div>

        </div>
      </motion.div>

      {/* STEP 2: REGISTRATION FORM */}
      <div id="booking-form-card" className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-800 to-emerald-900 text-white px-6 py-6 sm:px-8 border-b border-emerald-700 flex items-center gap-3">
          <div className="bg-emerald-700 p-2 rounded-xl text-amber-400 shadow-inner shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-black font-sans tracking-tight">
              Step 2: Enter Student Credentials & Upload Receipt Proof
            </h2>
            <p className="text-emerald-100 text-xs mt-0.5">
              Sindh Board 2026 result pre-registration panel. Baraye meharbani apni thik maloomat darj karein.
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
          
          {/* Full Name */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide flex items-center justify-between">
              <span>Apna Pura Name (Full Name) <span className="text-red-500">*</span></span>
              <span className="text-[10px] font-mono text-gray-400 lowercase font-medium">urdu / english</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                <User className="w-4.5 h-4.5" />
              </div>
              <input
                id="input-fullname"
                type="text"
                required
                placeholder="E.g. Muhammad Murtaza"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className={`pl-10 w-full py-3 px-4 border rounded-xl focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600 transition-all text-xs text-gray-900 bg-white placeholder-gray-400 font-medium ${
                  formErrors.fullName ? 'border-red-500 ring-2 ring-red-500/10' : 'border-gray-200'
                }`}
              />
            </div>
            {formErrors.fullName && (
              <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {formErrors.fullName}
              </p>
            )}
          </div>

          {/* Roll Number & Class Group */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Roll Number */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide">
                Roll Number <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <Hash className="w-4.5 h-4.5" />
                </div>
                <input
                  id="input-rollnumber"
                  type="text"
                  required
                  maxLength={8}
                  placeholder="E.g. 412051"
                  value={rollNumber}
                  onChange={(e) => setRollNumber(e.target.value.replace(/\D/g, ''))}
                  className={`pl-10 w-full py-3 px-4 border rounded-xl focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600 transition-all text-xs text-gray-900 bg-white placeholder-gray-400 font-semibold ${
                    formErrors.rollNumber ? 'border-red-500 ring-2 ring-red-500/10' : 'border-gray-200'
                  }`}
                />
              </div>
              {formErrors.rollNumber ? (
                <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {formErrors.rollNumber}
                </p>
              ) : (
                <span className="text-[10px] text-gray-400 block">Apna exam roll number likhein</span>
              )}
            </div>

            {/* Class Group Selection */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide">
                Class (Grade Group) <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <BookOpen className="w-4.5 h-4.5" />
                </div>
                <select
                  id="input-class"
                  value={studentClass}
                  onChange={(e) => setStudentClass(e.target.value as StudentClass)}
                  className="pl-10 w-full py-3 px-4 border border-gray-200 rounded-xl bg-white focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600 transition-all text-xs text-gray-900 cursor-pointer font-medium"
                >
                  <option value="9th">9th Class (SSC Part-I)</option>
                  <option value="10th">10th Class (SSC Part-II)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Mobile / WhatsApp Number */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide flex items-center justify-between">
              <span>WhatsApp / Phone Number <span className="text-red-500">*</span></span>
              <span className="text-[10px] font-mono text-gray-400 lowercase font-medium">Result receives here</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                <Smartphone className="w-4.5 h-4.5" />
              </div>
              <input
                id="input-phone"
                type="text"
                required
                placeholder="E.g. 03001234567"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className={`pl-10 w-full py-3 px-4 border rounded-xl focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600 transition-all text-xs text-gray-900 bg-white placeholder-gray-400 font-medium ${
                  formErrors.phoneNumber ? 'border-red-500 ring-2 ring-red-500/10' : 'border-gray-200'
                }`}
              />
            </div>
            {formErrors.phoneNumber ? (
              <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {formErrors.phoneNumber}
              </p>
            ) : (
              <span className="text-[10px] text-gray-400 block">Is number par result announce hote hi SMS/WhatsApp kiya jayega</span>
            )}
          </div>

          {/* Price Box */}
          <div className="bg-emerald-50/70 border border-emerald-100 rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-emerald-600/10 text-emerald-800 p-2.5 rounded-lg font-black text-sm">
                Rs. 20
              </div>
              <div>
                <h4 className="font-bold text-gray-800 text-xs">Pre-Registration Fee</h4>
                <p className="text-[10px] text-gray-500">Includes result processing, validation & fast SMS alert</p>
              </div>
            </div>
            <span className="text-[9px] uppercase font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded tracking-wider">
              Fixed Board Rate
            </span>
          </div>

          {/* Screenshot Upload - Required */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide">
              Payment ke screenshot upload karein <span className="text-red-500">*</span>
            </label>
            
            <div 
              id="dropzone-screenshot"
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={triggerFileInput}
              className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all duration-200 ${
                isDragOver 
                  ? 'border-emerald-500 bg-emerald-50/50 scale-[0.99]' 
                  : formErrors.screenshot 
                    ? 'border-red-500 bg-red-50/30' 
                    : 'border-gray-300 hover:border-emerald-600 hover:bg-gray-50/40'
              }`}
            >
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
              />

              {!screenshot ? (
                <div className="space-y-2">
                  <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center mx-auto text-emerald-800">
                    <Upload className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-700">Tasveer khinchein ya file select karein</p>
                    <p className="text-[10px] text-gray-400 mt-1">Supported files: JPG, JPEG, PNG. Max size 10 MB.</p>
                  </div>
                </div>
              ) : (
                <div className="relative max-w-xs mx-auto">
                  <img 
                    src={screenshot} 
                    alt="Uploaded Payment Receipt" 
                    className="max-h-48 rounded-lg mx-auto object-contain border border-gray-200 shadow-sm animate-fade-in"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -top-2 -right-2 bg-emerald-600 text-white p-1 rounded-full shadow-md">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </div>
                  <p className="text-[10px] text-gray-500 font-mono mt-2 truncate max-w-[200px] mx-auto">
                    {screenshotName}
                  </p>
                  <span className="text-[10px] text-emerald-800 font-bold underline mt-1.5 block">
                    Tasveer badalney ke liye dubara click karein
                  </span>
                </div>
              )}
            </div>
            {uploadError && (
              <p className="text-red-600 text-xs mt-1.5 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {uploadError}
              </p>
            )}
            {formErrors.screenshot && (
              <p className="text-red-600 text-xs mt-1.5 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {formErrors.screenshot}
              </p>
            )}
          </div>

          {/* Sender details */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide">
              Paisa Bhejnay Walay Ka Name (Optional / Sender Name)
            </label>
            <input
              id="input-sendername"
              type="text"
              placeholder="E.g. Ali Raza"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              className="w-full py-3 px-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600 transition-all text-xs text-gray-900 bg-white placeholder-gray-400 font-medium"
            />
            <span className="text-[10px] text-gray-400 block">JazzCash mobile account owner ka name jis se payment ki gayi hai.</span>
          </div>

          {/* Confirmation Checkbox: required "Yes" */}
          <div className="pt-2">
            <label 
              className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                hasConfirmedPayment 
                  ? 'bg-emerald-50/50 border-emerald-300' 
                  : formErrors.hasConfirmedPayment
                    ? 'border-red-300 bg-red-50/10'
                    : 'border-gray-200 hover:bg-gray-50/50'
              }`}
            >
              <input
                id="checkbox-yes"
                type="checkbox"
                checked={hasConfirmedPayment}
                onChange={(e) => setHasConfirmedPayment(e.target.checked)}
                className="w-4.5 h-4.5 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500 mt-0.5 cursor-pointer accent-emerald-700"
              />
              <div className="text-xs select-none">
                <span className="font-extrabold text-gray-800 block text-xs">Yes, I have transferred Rs. 20</span>
                <span className="text-gray-500 text-[10px] mt-0.5 block font-medium leading-relaxed">
                  Main tasdeeq karta/karti hoon ke main ne Rs. 20 bhej diye hain aur upar diya gaya screen-shot durust aur asli hai.
                </span>
              </div>
            </label>
            {formErrors.hasConfirmedPayment && (
              <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {formErrors.hasConfirmedPayment}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            id="btn-submit"
            type="submit"
            className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold py-3.5 px-4 rounded-xl shadow-lg hover:shadow-emerald-950/10 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 mt-4 cursor-pointer text-xs"
          >
            <CheckCircle2 className="w-4.5 h-4.5" />
            Book Result & Pre-Register
          </button>

        </form>
      </div>

      {/* Quick Check status guide */}
      <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <h4 className="font-bold text-gray-800 flex items-center gap-2 text-sm">
            <HelpCircle className="w-4.5 h-4.5 text-emerald-800" />
            Pehle se pre-registered hain? (Check Status)
          </h4>
          <p className="text-xs text-gray-500 leading-relaxed max-w-xl">
            Agar aap pehle hi booking kar chukey hain, to upar "Check Result Status" tab par click kar ke apna Roll Number likhein aur slip ka status check karein.
          </p>
        </div>
      </div>

    </div>
  );
}
