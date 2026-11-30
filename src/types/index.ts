export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL?: string | null;
  role?: 'Super Admin' | 'HR Manager' | 'Employee';
  companyName?: string;
  initials?: string;
}

export type DepartmentType = 'Technology' | 'Non Technology' | 'Unassigned';

export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  department: DepartmentType;
  role: string;
  status: 'Active' | 'Inactive' | 'On Leave';
  joiningDate: string;
  salary: number;
  avatar?: string;
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  department: DepartmentType;
  date: string;
  status: 'Present' | 'Late' | 'Absent' | 'On Leave' | 'Not Marked';
  checkIn?: string;
  checkOut?: string;
  workHours?: string;
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  department: DepartmentType;
  leaveType: 'Casual' | 'Sick' | 'Annual' | 'Maternity' | 'Unpaid';
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  appliedDate: string;
}

export interface PayrollRecord {
  id: string;
  month: string;
  year: number;
  status: 'Draft' | 'Processing' | 'Paid';
  totalEmployees: number;
  grossAmount: number;
  deductions: number;
  netPay: number;
  processedDate?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'info' | 'warning' | 'success' | 'alert';
  read: boolean;
}

export interface ShiftSchedule {
  id: string;
  employeeId: string;
  employeeName: string;
  department: DepartmentType;
  shift: 'Morning (09:00 - 18:00)' | 'Evening (13:00 - 22:00)' | 'Night (21:00 - 06:00)';
  days: string[];
}

export interface OvertimeRecord {
  id: string;
  employeeName: string;
  department: DepartmentType;
  date: string;
  hours: number;
  ratePerHour: number;
  totalPay: number;
  status: 'Approved' | 'Pending' | 'Rejected';
}

export interface HolidayItem {
  id: string;
  name: string;
  date: string;
  day: string;
  type: 'National' | 'Restricted' | 'Company';
}
