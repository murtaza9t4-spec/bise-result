export type StudentClass = '9th' | '10th';

export type BookingStatus =
  | 'Pending Verification'
  | 'Payment Verified'
  | 'Result Booked (Awaiting Announcement)'
  | 'Result Released'
  | 'Rejected';

export interface SubjectMarks {
  name: string;
  maxMarks: number;
  obtainedMarks: number;
  grade: string;
}

export interface ResultReport {
  rollNumber: string;
  studentClass: StudentClass;
  studentName: string;
  fatherName: string;
  schoolName: string;
  subjects: SubjectMarks[];
  totalMax: number;
  totalObtained: number;
  overallGrade: string;
  resultStatus: 'PASS' | 'FAIL';
  announcedAt: string;
}

export interface Booking {
  id: string;
  fullName: string;
  rollNumber: string;
  studentClass: StudentClass;
  phoneNumber: string;
  senderName?: string;
  transactionId: string;
  screenshotUrl: string; // Base64 representation of uploaded screenshot
  screenshotName: string;
  hasConfirmedPayment: boolean;
  status: BookingStatus;
  statusRemarks?: string;
  createdAt: string;
  resultData?: ResultReport;
}
