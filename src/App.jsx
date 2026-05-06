import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Toaster } from "react-hot-toast";
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Experts from "./pages/Experts";
import Payments from "./pages/Payments";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";
import Profile from "./pages/Profile";
import ChangePassword from "./pages/ChangePassword";
import ExpertList from "./pages/experts/ExpertList";
import ExpertDetail from "./pages/experts/ExpertDetail";
import CustomerList from "./pages/customers/CustomerList";
import CustomerDetail from "./pages/customers/CustomerDetail";
import BookingList from "./pages/bookings/BookingList";
import BookingDetail from "./pages/bookings/BookingDetail";

import SupportTicketList from "./pages/support/SupportTicketList";
import SupportTicketDetail from "./pages/support/SupportTicketDetail";
import Settings from "./pages/settings/Settings";
import KYCList from "./pages/kyc/KYCList";
import KYCDetail from "./pages/kyc/KYCDetail";
import AdminUserList from "./pages/admin/AdminUserList";
import AdminUserDetail from "./pages/admin/AdminUserDetail";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";
import { AuthProvider } from "./context/AuthContext";
import { BrandingProvider } from "./context/BrandingContext";
import BookingChatUI from "./pages/bookings/BookingChat";
import Payouts from "./pages/Payouts/Payouts";
import Reports from "./pages/Reports/Reports";
import SettingsForm from "./pages/settings/LogoUpload";
import ExpertBookingAdmin from "./pages/experts/ExpertBookingList";
import AddExpert from "./pages/experts/AddExpert";
import BookingView from "./pages/bookings/BookingView";
import ExpertWallet from "./pages/Payouts/PayoutsApperoval";
import ExpertView from "./pages/experts/ExpertProfileView";
import Refund from "./pages/Refund/Refund";
import ExpertProfileUpdate from "./pages/experts/updatedExpertProfile";
import ShareView from "./pages/experts/ShareExpertProfile";
import Notifications from "./pages/Notifications/Notifications";
import IndivusualChat from "./pages/IndivusualChat/IndivusualChat";
import NotificationsData from "./pages/Notifications/Notification";
import CompleteProfile from "./pages/completeProfile/CompleteProfile";

function App() {
  return (
    <AuthProvider>
      <BrandingProvider>
        <Router>
          <Toaster position="top-right" />
          <Routes>
            {/* Public Auth Routes (Redirect to Dashboard if logged in) */}
            <Route
              path="/login"
              element={
                <PublicRoute>
                  <Login />
                </PublicRoute>
              }
            />
            <Route
              path="/register"
              element={
                <PublicRoute>
                  <Signup />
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
            <Route
              path="/resetpassword/:token"
              element={
                <PublicRoute>
                  <ResetPassword />
                </PublicRoute>
              }
            />

            {/* Public share view — no auth, no layout */}
            <Route path="/experts/app/view/:id" element={<ShareView />} />

            {/* Protected Dashboard Routes (Redirect to Login if not logged in) */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Dashboard />} />
              <Route path="customers" element={<CustomerList />} />
              <Route path="customers/:id" element={<CustomerDetail />} />
              <Route path="experts" element={<Experts />} />
              <Route
                path="experts/update/:id"
                element={<ExpertProfileUpdate />}
              />
              <Route path="experts" element={<ExpertList />} />
              <Route path="payouts" element={<ExpertWallet />} />
              <Route path="payouts/:id" element={<ExpertWallet />} />
              <Route path="reports" element={<Reports />} />
              {/* <Route path="notifications" element={<Notifications />} /> */}
              <Route path="notifications" element={<NotificationsData />} />

              <Route path="experts/:id" element={<ExpertDetail />} />
              <Route
                path="experts/bookings/:id"
                element={<ExpertBookingAdmin />}
              />
              <Route path="experts/add" element={<AddExpert />} />
              <Route path="experts/view/:id" element={<ExpertView />} />
              <Route path="Complete-Profile" element={<CompleteProfile />} />
              <Route path="bookings" element={<BookingList />} />
              <Route path="bookings/view/:id" element={<BookingView />} />
              <Route path="bookings/:id" element={<BookingChatUI />} />
              <Route path="refunds" element={<Refund />} />
              <Route path="support" element={<SupportTicketList />} />
              <Route path="support/:id" element={<SupportTicketDetail />} />
              <Route path="payments" element={<Payments />} />
              <Route path="settings" element={<SettingsForm />} />
              <Route path="kyc" element={<KYCList />} />
              <Route path="kyc/:id" element={<KYCDetail />} />
              <Route path="admins" element={<AdminUserList />} />
              <Route path="admins/:id" element={<AdminUserDetail />} />
              <Route path="profile" element={<Profile />} />
              <Route path="change-password" element={<ChangePassword />} />
              <Route path="chat/:name/:id" element={<IndivusualChat />} />
              {/* Redirect unknown routes to dashboard */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </Router>
      </BrandingProvider>
    </AuthProvider>
  );
}

export default App;
