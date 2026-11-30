import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import { ProtectedRoute, PublicRoute } from './components/auth/ProtectedRoute';

// Auth Pages
import { Login } from './pages/auth/Login';
import { SignUp } from './pages/auth/SignUp';
import { ForgotPassword } from './pages/auth/ForgotPassword';

// Layout & Dashboard
import { DashboardLayout } from './components/layout/DashboardLayout';
import { Dashboard } from './pages/dashboard/Dashboard';

// Sub-pages
import { Employees } from './pages/employees/Employees';
import { Attendance } from './pages/attendance/Attendance';
import { Leaves } from './pages/leaves/Leaves';
import { Payroll } from './pages/payroll/Payroll';
import { Recruitment } from './pages/recruitment/Recruitment';
import { Onboarding } from './pages/onboarding/Onboarding';
import { Offboarding } from './pages/offboarding/Offboarding';
import { WorkforceScheduling } from './pages/scheduling/WorkforceScheduling';
import { Overtime } from './pages/overtime/Overtime';
import { Holidays } from './pages/holidays/Holidays';

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Auth Routes */}
            <Route
              path="/login"
              element={
                <PublicRoute>
                  <Login />
                </PublicRoute>
              }
            />
            <Route
              path="/signup"
              element={
                <PublicRoute>
                  <SignUp />
                </PublicRoute>
              }
            />
            <Route
              path="/forgot-password"
              element={
                <PublicRoute>
                  <ForgotPassword />
                </PublicRoute>
              }
            />

            {/* Protected Application Routes */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="employees" element={<Employees />} />
              <Route path="recruitment" element={<Recruitment />} />
              <Route path="onboarding" element={<Onboarding />} />
              <Route path="offboarding" element={<Offboarding />} />
              <Route path="attendance" element={<Attendance />} />
              <Route path="leaves" element={<Leaves />} />
              <Route path="scheduling" element={<WorkforceScheduling />} />
              <Route path="overtime" element={<Overtime />} />
              <Route path="holidays" element={<Holidays />} />
              <Route path="payroll" element={<Payroll />} />
            </Route>

            {/* Fallback route */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </BrowserRouter>
      </AppProvider>
    </AuthProvider>
  );
};

export default App;
