import React, { createContext, useContext, useState, useEffect } from 'react';
import type { 
  Employee, 
  AttendanceRecord, 
  LeaveRequest, 
  NotificationItem, 
  DepartmentType,
  ShiftSchedule,
  OvertimeRecord,
  HolidayItem
} from '../types';
import { encryptData, decryptData, cleanupLegacyPlainKeys } from '../utils/secureStorage';

interface PersistedAppState {
  employees: Employee[];
  attendanceRecords: AttendanceRecord[];
  leaves: LeaveRequest[];
  payrollStatus: 'Draft' | 'Processing' | 'Paid';
  payrollAmount: string;
  payrollStatusText: string;
}

const SEC_APP_KEY = '__sec_app_state';

interface AppContextType {
  // Company
  currentCompany: string;
  setCurrentCompany: (company: string) => void;
  availableCompanies: string[];

  // Employees
  employees: Employee[];
  addEmployee: (emp: Omit<Employee, 'id'>) => void;
  updateEmployee: (id: string, emp: Partial<Employee>) => void;
  deleteEmployee: (id: string) => void;
  resetToDemoData: () => void;

  // Stats
  totalEmployees: number;
  activeEmployees: number;
  nonTechEmployees: number;
  unassignedEmployees: number;
  techEmployees: number;
  
  // Attendance
  attendanceRecords: AttendanceRecord[];
  todayAttendanceRatio: string;
  attendanceBreakdown: {
    present: number;
    late: number;
    onLeave: number;
    absent: number;
    notMarked: number;
  };
  markAttendance: (recordId: string, status: 'Present' | 'Late' | 'Absent') => void;

  // Leaves
  leaves: LeaveRequest[];
  onLeaveCount: number;
  pendingLeavesCount: number;
  approveLeave: (id: string) => void;
  rejectLeave: (id: string) => void;
  applyLeave: (leave: Omit<LeaveRequest, 'id' | 'appliedDate' | 'status'>) => void;

  // Loans
  activeLoansCount: number;

  // Payroll
  currentPayrollStatus: 'Draft' | 'Processing' | 'Paid';
  currentPayrollMonth: string;
  lastPayrollAmount: string;
  lastPayrollStatus: string;
  payrollTrendData: { month: string; netPaid: number; amountLabel: string }[];
  runPayroll: () => Promise<void>;

  // Overtime & Shifts & Holidays
  shifts: ShiftSchedule[];
  overtimeRecords: OvertimeRecord[];
  holidays: HolidayItem[];

  // Notifications
  notifications: NotificationItem[];
  markNotificationAsRead: (id: string) => void;
  clearAllNotifications: () => void;
}

export const initialEmployees: Employee[] = [
  {
    id: 'EMP-001',
    name: 'Devon Lane',
    email: 'devon.lane@ameego.com',
    phone: '+1 (555) 234-5678',
    department: 'Technology',
    role: 'Lead Software Engineer',
    status: 'Active',
    joiningDate: '2023-03-15',
    salary: 85000,
  },
  {
    id: 'EMP-002',
    name: 'Courtney Henry',
    email: 'courtney.henry@ameego.com',
    phone: '+1 (555) 345-6789',
    department: 'Technology',
    role: 'Full Stack Developer',
    status: 'Active',
    joiningDate: '2023-07-01',
    salary: 72000,
  },
  {
    id: 'EMP-003',
    name: 'Eleanor Pena',
    email: 'eleanor.pena@ameego.com',
    phone: '+1 (555) 456-7890',
    department: 'Non Technology',
    role: 'HR Business Partner',
    status: 'Active',
    joiningDate: '2022-11-10',
    salary: 68000,
  },
  {
    id: 'EMP-004',
    name: 'Arlene McCoy',
    email: 'arlene.mccoy@ameego.com',
    phone: '+1 (555) 567-8901',
    department: 'Non Technology',
    role: 'Finance Operations Specialist',
    status: 'Active',
    joiningDate: '2023-01-20',
    salary: 64000,
  },
  {
    id: 'EMP-005',
    name: 'Albert Flores',
    email: 'albert.flores@ameego.com',
    phone: '+1 (555) 678-9012',
    department: 'Non Technology',
    role: 'Talent Acquisition Manager',
    status: 'Active',
    joiningDate: '2022-08-14',
    salary: 70000,
  },
  {
    id: 'EMP-006',
    name: 'Savannah Nguyen',
    email: 'savannah.n@ameego.com',
    phone: '+1 (555) 789-0123',
    department: 'Non Technology',
    role: 'Marketing Lead',
    status: 'Active',
    joiningDate: '2023-05-18',
    salary: 66000,
  },
  {
    id: 'EMP-007',
    name: 'Cody Fisher',
    email: 'cody.fisher@ameego.com',
    phone: '+1 (555) 890-1234',
    department: 'Unassigned',
    role: 'Associate Trainee',
    status: 'Active',
    joiningDate: '2026-11-01',
    salary: 35000,
  },
  {
    id: 'EMP-008',
    name: 'Jane Cooper',
    email: 'jane.cooper@ameego.com',
    phone: '+1 (555) 901-2345',
    department: 'Unassigned',
    role: 'Management Intern',
    status: 'Active',
    joiningDate: '2026-11-15',
    salary: 32000,
  },
];

export const initialAttendance: AttendanceRecord[] = [
  { id: 'ATT-1', employeeId: 'EMP-001', employeeName: 'Devon Lane', department: 'Technology', date: '2026-11-24', status: 'Present', checkIn: '08:58 AM', checkOut: '06:02 PM', workHours: '9h 04m' },
  { id: 'ATT-2', employeeId: 'EMP-002', employeeName: 'Courtney Henry', department: 'Technology', date: '2026-11-24', status: 'Present', checkIn: '09:05 AM', checkOut: '06:15 PM', workHours: '9h 10m' },
  { id: 'ATT-3', employeeId: 'EMP-003', employeeName: 'Eleanor Pena', department: 'Non Technology', date: '2026-11-24', status: 'Present', checkIn: '08:45 AM', checkOut: '05:50 PM', workHours: '9h 05m' },
  { id: 'ATT-4', employeeId: 'EMP-004', employeeName: 'Arlene McCoy', department: 'Non Technology', date: '2026-11-24', status: 'Late', checkIn: '09:35 AM', checkOut: '--', workHours: 'In Progress' },
  { id: 'ATT-5', employeeId: 'EMP-005', employeeName: 'Albert Flores', department: 'Non Technology', date: '2026-11-24', status: 'Late', checkIn: '09:42 AM', checkOut: '--', workHours: 'In Progress' },
  { id: 'ATT-6', employeeId: 'EMP-006', employeeName: 'Savannah Nguyen', department: 'Non Technology', date: '2026-11-24', status: 'Late', checkIn: '09:50 AM', checkOut: '--', workHours: 'In Progress' },
  { id: 'ATT-7', employeeId: 'EMP-007', employeeName: 'Cody Fisher', department: 'Unassigned', date: '2026-11-24', status: 'Not Marked', checkIn: '--', checkOut: '--', workHours: '--' },
  { id: 'ATT-8', employeeId: 'EMP-008', employeeName: 'Jane Cooper', department: 'Unassigned', date: '2026-11-24', status: 'Not Marked', checkIn: '--', checkOut: '--', workHours: '--' },
];

export const initialLeaves: LeaveRequest[] = [
  {
    id: 'LV-001',
    employeeId: 'EMP-002',
    employeeName: 'Courtney Henry',
    department: 'Technology',
    leaveType: 'Annual',
    startDate: '2026-11-28',
    endDate: '2026-11-30',
    days: 3,
    reason: 'Family wedding event in hometown',
    status: 'Pending',
    appliedDate: '2026-11-22'
  }
];

export const initialNotifications: NotificationItem[] = [
  {
    id: 'NOTIF-1',
    title: 'Pending Leave Request',
    message: 'Courtney Henry submitted an Annual Leave request for Nov 28 - Nov 30.',
    time: '2 hours ago',
    type: 'warning',
    read: false
  },
  {
    id: 'NOTIF-2',
    title: 'Payroll Run Ready',
    message: 'November 2026 Payroll draft is ready for review and disbursement.',
    time: '5 hours ago',
    type: 'info',
    read: false
  },
  {
    id: 'NOTIF-3',
    title: 'New Hires Onboarding',
    message: 'Jane Cooper and Cody Fisher joined the organization. Review onboarding status.',
    time: '1 day ago',
    type: 'success',
    read: true
  }
];

export const initialShifts: ShiftSchedule[] = [
  { id: 'SH-1', employeeId: 'EMP-001', employeeName: 'Devon Lane', department: 'Technology', shift: 'Morning (09:00 - 18:00)', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] },
  { id: 'SH-2', employeeId: 'EMP-002', employeeName: 'Courtney Henry', department: 'Technology', shift: 'Morning (09:00 - 18:00)', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] },
  { id: 'SH-3', employeeId: 'EMP-003', employeeName: 'Eleanor Pena', department: 'Non Technology', shift: 'Morning (09:00 - 18:00)', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] },
  { id: 'SH-4', employeeId: 'EMP-004', employeeName: 'Arlene McCoy', department: 'Non Technology', shift: 'Morning (09:00 - 18:00)', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] },
];

export const initialOvertime: OvertimeRecord[] = [
  { id: 'OT-1', employeeName: 'Devon Lane', department: 'Technology', date: '2026-11-20', hours: 3.5, ratePerHour: 450, totalPay: 1575, status: 'Approved' },
  { id: 'OT-2', employeeName: 'Courtney Henry', department: 'Technology', date: '2026-11-21', hours: 2.0, ratePerHour: 400, totalPay: 800, status: 'Approved' },
  { id: 'OT-3', employeeName: 'Arlene McCoy', department: 'Non Technology', date: '2026-11-23', hours: 4.0, ratePerHour: 350, totalPay: 1400, status: 'Pending' },
];

export const initialHolidays: HolidayItem[] = [
  { id: 'H-1', name: 'New Year Day', date: 'Jan 01, 2026', day: 'Thursday', type: 'National' },
  { id: 'H-2', name: 'Republic Day', date: 'Jan 26, 2026', day: 'Monday', type: 'National' },
  { id: 'H-3', name: 'Holi Festival', date: 'Mar 04, 2026', day: 'Wednesday', type: 'National' },
  { id: 'H-4', name: 'Labor Day', date: 'May 01, 2026', day: 'Friday', type: 'National' },
  { id: 'H-5', name: 'Independence Day', date: 'Aug 15, 2026', day: 'Saturday', type: 'National' },
  { id: 'H-6', name: 'Gandhi Jayanti', date: 'Oct 02, 2026', day: 'Friday', type: 'National' },
  { id: 'H-7', name: 'Diwali', date: 'Nov 08, 2026', day: 'Sunday', type: 'National' },
  { id: 'H-8', name: 'Christmas Day', date: 'Dec 25, 2026', day: 'Friday', type: 'National' },
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentCompany, setCurrentCompany] = useState<string>('Ameego Labs');
  const availableCompanies = ['Ameego Labs', 'Ameego Technologies Inc.', 'Ameego Global Operations'];

  // Load from encrypted storage or use initial default
  const [savedInitial] = useState(() => {
    cleanupLegacyPlainKeys();
    return decryptData<PersistedAppState | null>(localStorage.getItem(SEC_APP_KEY), null);
  });

  const [employees, setEmployees] = useState<Employee[]>(() => savedInitial?.employees || initialEmployees);
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>(() => savedInitial?.attendanceRecords || initialAttendance);
  const [leaves, setLeaves] = useState<LeaveRequest[]>(() => savedInitial?.leaves || initialLeaves);
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);

  // Payroll state matching screenshot
  const [currentPayrollStatus, setCurrentPayrollStatus] = useState<'Draft' | 'Processing' | 'Paid'>(() => savedInitial?.payrollStatus || 'Draft');
  const [currentPayrollMonth] = useState<string>('Nov 2026');
  const [lastPayrollAmount, setLastPayrollAmount] = useState<string>(() => savedInitial?.payrollAmount || '₹29,371');
  const [lastPayrollStatus, setLastPayrollStatus] = useState<string>(() => savedInitial?.payrollStatusText || 'Net pay, Nov 2026 · Draft');

  // Save encrypted data to single obfuscated token key when state changes
  useEffect(() => {
    const payload: PersistedAppState = {
      employees,
      attendanceRecords,
      leaves,
      payrollStatus: currentPayrollStatus,
      payrollAmount: lastPayrollAmount,
      payrollStatusText: lastPayrollStatus,
    };
    localStorage.setItem(SEC_APP_KEY, encryptData(payload));
  }, [employees, attendanceRecords, leaves, currentPayrollStatus, lastPayrollAmount, lastPayrollStatus]);

  // Historical Payroll trend data matching the bar chart in screenshot
  const [payrollTrendData] = useState([
    { month: 'Jul', netPaid: 135000, amountLabel: '1.35L' },
    { month: 'Aug', netPaid: 152000, amountLabel: '1.52L' },
    { month: 'Sep', netPaid: 168000, amountLabel: '1.68L' },
    { month: 'Oct', netPaid: 184000, amountLabel: '1.84L' },
    { month: 'Nov', netPaid: 195000, amountLabel: '1.95L' },
  ]);

  // Derived counts (Live reactive!)
  const totalEmployees = employees.length;
  const activeEmployees = employees.filter(e => e.status === 'Active').length;
  const nonTechEmployees = employees.filter(e => e.department === 'Non Technology').length;
  const unassignedEmployees = employees.filter(e => e.department === 'Unassigned').length;
  const techEmployees = employees.filter(e => e.department === 'Technology').length;

  // Attendance breakdown
  const presentCount = attendanceRecords.filter(a => a.status === 'Present').length;
  const lateCount = attendanceRecords.filter(a => a.status === 'Late').length;
  const onLeaveAttendanceCount = attendanceRecords.filter(a => a.status === 'On Leave').length;
  const absentCount = attendanceRecords.filter(a => a.status === 'Absent').length;
  const notMarkedCount = attendanceRecords.filter(a => a.status === 'Not Marked').length;

  const attendedTotal = presentCount + lateCount;
  const todayAttendanceRatio = `${attendedTotal} / ${totalEmployees}`;

  const attendanceBreakdown = {
    present: presentCount,
    late: lateCount,
    onLeave: onLeaveAttendanceCount,
    absent: absentCount,
    notMarked: notMarkedCount,
  };

  // Leaves
  const onLeaveCount = employees.filter(e => e.status === 'On Leave').length;
  const pendingLeavesCount = leaves.filter(l => l.status === 'Pending').length;
  const activeLoansCount = 0;

  // Reset to initial demo data matching screenshot
  const resetToDemoData = () => {
    setEmployees(initialEmployees);
    setAttendanceRecords(initialAttendance);
    setLeaves(initialLeaves);
    setCurrentPayrollStatus('Draft');
    setLastPayrollAmount('₹29,371');
    setLastPayrollStatus('Net pay, Nov 2026 · Draft');
    localStorage.removeItem(SEC_APP_KEY);
    cleanupLegacyPlainKeys();
  };

  const addEmployee = (empData: Omit<Employee, 'id'>) => {
    const newId = `EMP-00${employees.length + 1}`;
    const newEmp: Employee = { ...empData, id: newId };
    setEmployees(prev => [newEmp, ...prev]);

    // Add to attendance list
    const newAtt: AttendanceRecord = {
      id: `ATT-${Date.now()}`,
      employeeId: newId,
      employeeName: newEmp.name,
      department: newEmp.department,
      date: '2026-11-24',
      status: 'Not Marked',
      checkIn: '--',
      checkOut: '--',
      workHours: '--'
    };
    setAttendanceRecords(prev => [newAtt, ...prev]);

    // Add notification
    const newNotif: NotificationItem = {
      id: `NOTIF-${Date.now()}`,
      title: 'Employee Added',
      message: `${newEmp.name} was successfully added to ${newEmp.department}.`,
      time: 'Just now',
      type: 'success',
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const updateEmployee = (id: string, updated: Partial<Employee>) => {
    setEmployees(prev => prev.map(e => {
      if (e.id === id) {
        return { ...e, ...updated };
      }
      return e;
    }));

    // If name or department changed, sync with attendance
    if (updated.name || updated.department) {
      setAttendanceRecords(prev => prev.map(att => {
        if (att.employeeId === id) {
          return {
            ...att,
            employeeName: updated.name || att.employeeName,
            department: updated.department || att.department
          };
        }
        return att;
      }));
    }

    const notif: NotificationItem = {
      id: `NOTIF-${Date.now()}`,
      title: 'Employee Updated',
      message: `Employee details have been saved.`,
      time: 'Just now',
      type: 'info',
      read: false
    };
    setNotifications(prev => [notif, ...prev]);
  };

  const deleteEmployee = (id: string) => {
    const emp = employees.find(e => e.id === id);
    setEmployees(prev => prev.filter(e => e.id !== id));
    setAttendanceRecords(prev => prev.filter(a => a.employeeId !== id));

    if (emp) {
      const notif: NotificationItem = {
        id: `NOTIF-${Date.now()}`,
        title: 'Employee Removed',
        message: `${emp.name} was removed from the organization.`,
        time: 'Just now',
        type: 'alert',
        read: false
      };
      setNotifications(prev => [notif, ...prev]);
    }
  };

  const markAttendance = (recordId: string, status: 'Present' | 'Late' | 'Absent') => {
    setAttendanceRecords(prev => prev.map(att => {
      if (att.id === recordId) {
        return {
          ...att,
          status,
          checkIn: status === 'Late' ? '09:35 AM' : '09:00 AM',
          checkOut: status === 'Absent' ? '--' : '06:00 PM',
          workHours: status === 'Absent' ? '0h' : '9h 00m'
        };
      }
      return att;
    }));
  };

  const approveLeave = (id: string) => {
    setLeaves(prev => prev.map(l => l.id === id ? { ...l, status: 'Approved' } : l));
    const targetLeave = leaves.find(l => l.id === id);
    if (targetLeave) {
      const notif: NotificationItem = {
        id: `NOTIF-${Date.now()}`,
        title: 'Leave Approved',
        message: `Leave for ${targetLeave.employeeName} has been approved.`,
        time: 'Just now',
        type: 'success',
        read: false
      };
      setNotifications(prev => [notif, ...prev]);
    }
  };

  const rejectLeave = (id: string) => {
    setLeaves(prev => prev.map(l => l.id === id ? { ...l, status: 'Rejected' } : l));
  };

  const applyLeave = (leaveData: Omit<LeaveRequest, 'id' | 'appliedDate' | 'status'>) => {
    const newLeave: LeaveRequest = {
      ...leaveData,
      id: `LV-00${leaves.length + 1}`,
      appliedDate: '2026-11-24',
      status: 'Pending'
    };
    setLeaves(prev => [newLeave, ...prev]);
  };

  const runPayroll = async () => {
    setCurrentPayrollStatus('Processing');
    await new Promise(res => setTimeout(res, 1200));
    setCurrentPayrollStatus('Paid');
    setLastPayrollAmount('₹29,371');
    setLastPayrollStatus('Net pay, Nov 2026 · Processed & Paid');

    const notif: NotificationItem = {
      id: `NOTIF-${Date.now()}`,
      title: 'Payroll Disbursed',
      message: 'November 2026 payroll successfully processed and bank transfer orders submitted.',
      time: 'Just now',
      type: 'success',
      read: false
    };
    setNotifications(prev => [notif, ...prev]);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const clearAllNotifications = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <AppContext.Provider
      value={{
        currentCompany,
        setCurrentCompany,
        availableCompanies,
        employees,
        addEmployee,
        updateEmployee,
        deleteEmployee,
        resetToDemoData,
        totalEmployees,
        activeEmployees,
        nonTechEmployees,
        unassignedEmployees,
        techEmployees,
        attendanceRecords,
        todayAttendanceRatio,
        attendanceBreakdown,
        markAttendance,
        leaves,
        onLeaveCount,
        pendingLeavesCount,
        approveLeave,
        rejectLeave,
        applyLeave,
        activeLoansCount,
        currentPayrollStatus,
        currentPayrollMonth,
        lastPayrollAmount,
        lastPayrollStatus,
        payrollTrendData,
        runPayroll,
        shifts: initialShifts,
        overtimeRecords: initialOvertime,
        holidays: initialHolidays,
        notifications,
        markNotificationAsRead,
        clearAllNotifications
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
