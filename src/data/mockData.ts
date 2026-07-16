import { Booking, ResultReport } from '../types';

// Let's create helper to generate unique IDs
export const generateId = () => {
  return 'BISE-LRK-' + Math.floor(100000 + Math.random() * 900000);
};

export const SEED_RESULTS: ResultReport[] = [
  {
    rollNumber: '412051',
    studentClass: '10th',
    studentName: 'Muhammad Ali Abro',
    fatherName: 'Abdul Majeed Abro',
    schoolName: 'Govt. Pilot Higher Secondary School, Larkana',
    subjects: [
      { name: 'English Compulsory', maxMarks: 75, obtainedMarks: 68, grade: 'A1' },
      { name: 'Sindhi Salees', maxMarks: 75, obtainedMarks: 71, grade: 'A1' },
      { name: 'Mathematics', maxMarks: 75, obtainedMarks: 74, grade: 'A1' },
      { name: 'Physics', maxMarks: 75, obtainedMarks: 65, grade: 'A' },
      { name: 'Chemistry', maxMarks: 75, obtainedMarks: 62, grade: 'A' },
      { name: 'Biology', maxMarks: 75, obtainedMarks: 70, grade: 'A1' },
      { name: 'Pakistan Studies', maxMarks: 50, obtainedMarks: 45, grade: 'A1' },
      { name: 'Islamiat Normal', maxMarks: 50, obtainedMarks: 48, grade: 'A1' },
    ],
    totalMax: 550,
    totalObtained: 503,
    overallGrade: 'A1',
    resultStatus: 'PASS',
    announcedAt: '2026-07-15T10:00:00Z',
  },
  {
    rollNumber: '308945',
    studentClass: '9th',
    studentName: 'Sanam Junejo',
    fatherName: 'Ghulam Nabi Junejo',
    schoolName: 'Larkana Public School, Larkana',
    subjects: [
      { name: 'English Compulsory', maxMarks: 75, obtainedMarks: 64, grade: 'A' },
      { name: 'Urdu Compulsory', maxMarks: 75, obtainedMarks: 61, grade: 'A' },
      { name: 'General Mathematics', maxMarks: 75, obtainedMarks: 55, grade: 'B' },
      { name: 'General Science', maxMarks: 75, obtainedMarks: 58, grade: 'B' },
      { name: 'Computer Science', maxMarks: 75, obtainedMarks: 69, grade: 'A1' },
      { name: 'Civics', maxMarks: 75, obtainedMarks: 63, grade: 'A' },
      { name: 'Sindhi Compulsory', maxMarks: 50, obtainedMarks: 44, grade: 'A1' },
      { name: 'Islamiat Normal', maxMarks: 50, obtainedMarks: 42, grade: 'A1' },
    ],
    totalMax: 550,
    totalObtained: 456,
    overallGrade: 'A',
    resultStatus: 'PASS',
    announcedAt: '2026-07-15T10:00:00Z',
  },
];

export const SEED_BOOKINGS: Booking[] = [
  {
    id: 'BISE-LRK-2026-894215',
    fullName: 'Sajid Hussain Mangi',
    rollNumber: '412051',
    studentClass: '10th',
    phoneNumber: '+923012345678',
    senderName: 'Sajid Hussain',
    transactionId: '458932014785',
    screenshotUrl: '', // Will fall back to a styled card representing screenshot
    screenshotName: 'jazzcash_receipt_1.jpg',
    hasConfirmedPayment: true,
    status: 'Result Released',
    createdAt: '2026-07-14T11:20:00Z',
    resultData: SEED_RESULTS[0],
  },
  {
    id: 'BISE-LRK-2026-339210',
    fullName: 'Yasir Ali Shaikh',
    rollNumber: '415892',
    studentClass: '10th',
    phoneNumber: '+923339876543',
    senderName: 'Yasir Ali',
    transactionId: '887412035964',
    screenshotUrl: '',
    screenshotName: 'payment_done.png',
    hasConfirmedPayment: true,
    status: 'Result Booked (Awaiting Announcement)',
    createdAt: '2026-07-15T09:15:00Z',
  },
  {
    id: 'BISE-LRK-2026-104928',
    fullName: 'Barkat Ali Khuhro',
    rollNumber: '305841',
    studentClass: '9th',
    phoneNumber: '+923159988776',
    senderName: 'Barkat Ali',
    transactionId: '124578963251',
    screenshotUrl: '',
    screenshotName: 'screenshot_2026.jpg',
    hasConfirmedPayment: true,
    status: 'Pending Verification',
    createdAt: '2026-07-15T18:45:00Z',
  },
];

// List of some common subjects for custom marks creation
export const DEFAULT_SUBJECTS_LIST = [
  { name: 'English Compulsory', maxMarks: 75 },
  { name: 'Sindhi Compulsory / Urdu Normal', maxMarks: 75 },
  { name: 'Mathematics', maxMarks: 75 },
  { name: 'Physics', maxMarks: 75 },
  { name: 'Chemistry', maxMarks: 75 },
  { name: 'Computer Science / Biology', maxMarks: 75 },
  { name: 'Pakistan Studies', maxMarks: 50 },
  { name: 'Islamiat Normal', maxMarks: 50 },
];
