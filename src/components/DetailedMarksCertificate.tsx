import React, { useRef } from 'react';
import { Award, Printer, Shield, CheckCircle, HelpCircle, XCircle } from 'lucide-react';
import { ResultReport } from '../types';
import logoUrl from '../assets/images/bise_larkana_logo_1784168280750.jpg';

interface DMCProps {
  result: ResultReport;
}

export default function DetailedMarksCertificate({ result }: DMCProps) {
  const printAreaRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    const printContent = printAreaRef.current?.innerHTML;
    if (!printContent) return;

    const originalContent = document.body.innerHTML;
    
    // Simple mock window printing for sandboxed iframes
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>BISE Larkana DMC - ${result.rollNumber}</title>
            <link href="https://cdn.jsdelivr.net/npm/tailwindcss@3.4.1/dist/tailwind.min.css" rel="stylesheet">
            <style>
              body { font-family: sans-serif; padding: 20px; }
              @media print {
                .no-print { display: none; }
                body { padding: 0; }
              }
            </style>
          </head>
          <body>
            <div class="max-w-4xl mx-auto border-4 border-emerald-800 p-8 rounded-xl bg-white relative">
              ${printContent}
            </div>
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.focus();
      setTimeout(() => {
        printWindow.print();
        printWindow.close();
      }, 500);
    } else {
      // Fallback
      window.print();
    }
  };

  return (
    <div className="space-y-4">
      {/* Action button bar */}
      <div className="flex items-center justify-between bg-emerald-50 border border-emerald-100 p-4 rounded-xl no-print">
        <div className="flex items-center gap-2 text-emerald-800 text-sm">
          <Shield className="w-5 h-5 text-emerald-700" />
          <span className="font-semibold">Official Verified Marksheet</span>
        </div>
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 bg-emerald-800 hover:bg-emerald-900 text-white font-semibold py-2 px-4 rounded-lg text-xs transition-colors cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          Print / PDF Download
        </button>
      </div>

      {/* The Printable Certificate Container */}
      <div 
        ref={printAreaRef}
        className="border-8 border-double border-emerald-800 p-4 sm:p-8 rounded-2xl bg-white shadow-xl relative overflow-hidden"
      >
        {/* Background Watermark Crest */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] select-none pointer-events-none">
          <img 
            src={logoUrl} 
            alt="Board Crest Watermark" 
            className="w-[450px] h-[450px]"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Certificate Border Accents */}
        <div className="absolute top-2 left-2 right-2 bottom-2 border border-emerald-800/20 pointer-events-none rounded-lg"></div>

        {/* Certificate Header */}
        <div className="text-center pb-6 border-b-2 border-emerald-800/30 relative">
          <div className="flex justify-center mb-3">
            <img 
              src={logoUrl} 
              alt="Board Crest" 
              className="w-20 h-20 rounded-full border-2 border-amber-500 shadow-sm"
              referrerPolicy="no-referrer"
            />
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-emerald-950 uppercase tracking-tight">
            Board of Intermediate & Secondary Education, Larkana
          </h2>
          <p className="text-amber-600 text-xs font-bold tracking-widest uppercase mt-0.5">
            Sindh, Pakistan
          </p>
          <div className="mt-4 inline-block bg-emerald-900 text-amber-300 text-xs sm:text-sm font-extrabold px-6 py-1.5 rounded-full shadow-inner uppercase tracking-wider">
            Detailed Marks Certificate (DMC)
          </div>
          <p className="text-[11px] text-gray-500 mt-2 font-semibold">
            SECONDARY SCHOOL CERTIFICATE (SSC PART-{result.studentClass === '9th' ? 'I' : 'II'}) ANNUAL EXAMINATION 2026
          </p>
        </div>

        {/* Candidate Information Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 py-6 text-sm text-gray-800 border-b border-gray-100">
          <div className="space-y-2.5">
            <div className="flex">
              <span className="w-32 font-semibold text-gray-500 shrink-0 uppercase text-xs">Roll Number:</span>
              <span className="font-extrabold text-emerald-900 font-mono text-base">{result.rollNumber}</span>
            </div>
            <div className="flex">
              <span className="w-32 font-semibold text-gray-500 shrink-0 uppercase text-xs">Student Name:</span>
              <span className="font-bold text-gray-900 uppercase">{result.studentName}</span>
            </div>
            <div className="flex">
              <span className="w-32 font-semibold text-gray-500 shrink-0 uppercase text-xs">Father's Name:</span>
              <span className="font-bold text-gray-900 uppercase">{result.fatherName}</span>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex">
              <span className="w-32 font-semibold text-gray-500 shrink-0 uppercase text-xs">Class Group:</span>
              <span className="font-bold text-gray-900">{result.studentClass === '9th' ? 'SSC Part-I (9th Class)' : 'SSC Part-II (10th Class)'}</span>
            </div>
            <div className="flex">
              <span className="w-32 font-semibold text-gray-500 shrink-0 uppercase text-xs">Group Type:</span>
              <span className="font-bold text-gray-900">SCIENCE GROUP</span>
            </div>
            <div className="flex">
              <span className="w-32 font-semibold text-gray-500 shrink-0 uppercase text-xs">School / Institution:</span>
              <span className="font-semibold text-gray-700 text-xs truncate max-w-xs">{result.schoolName}</span>
            </div>
          </div>
        </div>

        {/* Detailed Marks Table */}
        <div className="py-6">
          <div className="overflow-x-auto rounded-lg border border-gray-200">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-emerald-800 text-white font-mono text-xs uppercase">
                <tr>
                  <th className="px-4 py-3 text-left font-bold tracking-wider">Sr.No.</th>
                  <th className="px-4 py-3 text-left font-bold tracking-wider">Examination Subjects</th>
                  <th className="px-4 py-3 text-center font-bold tracking-wider">Max Marks</th>
                  <th className="px-4 py-3 text-center font-bold tracking-wider">Obtained Marks</th>
                  <th className="px-4 py-3 text-center font-bold tracking-wider">Subject Grade</th>
                  <th className="px-4 py-3 text-center font-bold tracking-wider">Remarks</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100 text-xs font-medium text-gray-700">
                {result.subjects.map((subj, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-gray-50/50' : 'bg-white'}>
                    <td className="px-4 py-3 text-left font-mono font-bold text-gray-400">{idx + 1}</td>
                    <td className="px-4 py-3 text-left font-bold text-gray-800">{subj.name}</td>
                    <td className="px-4 py-3 text-center font-mono">{subj.maxMarks}</td>
                    <td className={`px-4 py-3 text-center font-bold font-mono ${subj.obtainedMarks < (subj.maxMarks * 0.33) ? 'text-red-600' : 'text-gray-950'}`}>
                      {subj.obtainedMarks}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${
                        subj.grade === 'A1' || subj.grade === 'A' 
                          ? 'bg-emerald-100 text-emerald-800' 
                          : subj.grade === 'F' 
                            ? 'bg-red-100 text-red-800' 
                            : 'bg-amber-100 text-amber-800'
                      }`}>
                        {subj.grade}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      {subj.obtainedMarks < (subj.maxMarks * 0.33) ? (
                        <span className="text-red-600 font-bold">FAIL</span>
                      ) : (
                        <span className="text-emerald-700 font-bold">PASS</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Total Summary Footer */}
        <div className="bg-emerald-950 text-white rounded-xl p-5 grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          <div className="text-center sm:text-left">
            <span className="text-[10px] text-emerald-300 uppercase block font-mono">Aggregated Score</span>
            <span className="text-2xl font-black font-mono text-amber-300">
              {result.totalObtained} / {result.totalMax}
            </span>
          </div>

          <div className="text-center">
            <span className="text-[10px] text-emerald-300 uppercase block font-mono">Overall Matric Grade</span>
            <div className="flex items-center justify-center gap-1.5 mt-1">
              <span className="text-xl font-extrabold text-white font-mono bg-emerald-800 px-3 py-0.5 rounded-lg border border-emerald-700">
                {result.overallGrade}
              </span>
              <span className="text-xs text-emerald-200">
                ({((result.totalObtained / result.totalMax) * 100).toFixed(1)}%)
              </span>
            </div>
          </div>

          <div className="text-center sm:text-right">
            <span className="text-[10px] text-emerald-300 uppercase block font-mono">Result Status</span>
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-bold text-xs mt-1 ${
              result.resultStatus === 'PASS' 
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' 
                : 'bg-red-500/20 text-red-300 border border-red-500/40'
            }`}>
              {result.resultStatus === 'PASS' ? <CheckCircle className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
              {result.resultStatus}ED (QUALIFIED)
            </span>
          </div>
        </div>

        {/* Signatures & Certification details */}
        <div className="pt-10 flex flex-col sm:flex-row items-center justify-between gap-8 text-xs text-gray-500">
          <div className="text-center sm:text-left space-y-1">
            <p className="font-mono">Verification Code: <strong className="text-gray-700">LRK-2026-{result.rollNumber}</strong></p>
            <p>Announced: <strong>{new Date(result.announcedAt).toLocaleDateString()}</strong></p>
            <p className="text-[10px] text-gray-400">Computer generated document. No manual signature required.</p>
          </div>

          <div className="text-center border-t border-gray-300 pt-3 w-48 font-mono">
            <span className="text-[11px] font-bold text-gray-700 block uppercase">Controller of Exams</span>
            <span className="text-[10px] text-gray-400 block tracking-widest mt-1">BISE Larkana</span>
          </div>
        </div>

      </div>
    </div>
  );
}
