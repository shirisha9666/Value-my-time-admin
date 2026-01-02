import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/Dashboard';
import Experts from './pages/Experts';
import Payments from './pages/Payments';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import ForgotPassword from './pages/auth/ForgotPassword';
import ResetPassword from './pages/auth/ResetPassword';
import Profile from './pages/Profile';
import ChangePassword from './pages/ChangePassword';
import ConsultantList from './pages/consultants/ConsultantList';
import ConsultantDetail from './pages/consultants/ConsultantDetail';
import CustomerList from './pages/customers/CustomerList';
import CustomerDetail from './pages/customers/CustomerDetail';
import BookingList from './pages/bookings/BookingList';
import BookingDetail from './pages/bookings/BookingDetail';
import TransactionList from './pages/transactions/TransactionList';
import SupportTicketList from './pages/support/SupportTicketList';
import SupportTicketDetail from './pages/support/SupportTicketDetail';
import Settings from './pages/settings/Settings';
import KYCList from './pages/kyc/KYCList';
import KYCDetail from './pages/kyc/KYCDetail';
import AdminUserList from './pages/admin/AdminUserList';
import AdminUserDetail from './pages/admin/AdminUserDetail';
import { AuthProvider } from './context/AuthContext';

// Simple placeholder page component for other routes
const PlaceholderPage = ({ title }) => (
  <div className="space-y-6">
    <div>
      <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
      <p className="mt-1 text-sm text-slate-500">Manage your {title.toLowerCase()} here.</p>
    </div>
    <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200 h-96 flex items-center justify-center text-slate-400">
      {title} Content Placeholder
    </div>
  </div>
);

function App() {
  return (
    <AuthProvider>
      <Router>
        <Toaster position="top-right" />
        <Routes>
          {/* Public Auth Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/resetpassword/:token" element={<ResetPassword />} />

          <Route path="/" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="customers" element={<CustomerList />} />
            <Route path="customers/:id" element={<CustomerDetail />} />
            <Route path="experts" element={<Experts />} />
            <Route path="consultants" element={<ConsultantList />} />
            <Route path="consultants/:id" element={<ConsultantDetail />} />
            <Route path="bookings" element={<BookingList />} />
            <Route path="bookings/:id" element={<BookingDetail />} />
            <Route path="transactions" element={<TransactionList />} />
            <Route path="support" element={<SupportTicketList />} />
            <Route path="support/:id" element={<SupportTicketDetail />} />
            <Route path="payments" element={<Payments />} />
            <Route path="settings" element={<Settings />} />
            <Route path="kyc" element={<KYCList />} />
            <Route path="kyc/:id" element={<KYCDetail />} />
            <Route path="admins" element={<AdminUserList />} />
            <Route path="admins/:id" element={<AdminUserDetail />} />
            <Route path="profile" element={<Profile />} />
            <Route path="change-password" element={<ChangePassword />} />
            {/* Redirect unknown routes to dashboard */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
