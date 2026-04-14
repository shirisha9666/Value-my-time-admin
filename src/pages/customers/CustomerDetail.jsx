import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  CreditCard,
  MessageSquare,
  Ban,
  CheckCircle,
  ArrowLeft,
  History,
  Shield,
  Globe,
  Smartphone,
  Clock,
  AlertCircle,
} from "lucide-react";
import axiosInstance from "../../api/axiosInstance";
import toast from "react-hot-toast";
import { CustomerContext } from "./customerContext";

const CustomerDetail = () => {
  const { id } = useParams();
  const { handleCustomer, customer, loading, status, setStatus } =
    useContext(CustomerContext);
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("overview");
  const [actionLoading, setActionLoading] = useState(false);
  const [customerSearch, setCustomerSearch] = useState("");

  const handleAction = async (action, note = "") => {
    try {
      setActionLoading(true);
      const endpoint =
        action === "block"
          ? `/admin/users/${id}/block`
          : `/admin/users/${id}/unblock`;
      await axiosInstance.put(endpoint, { note });
      toast.success(
        `User ${action === "block" ? "blocked" : "unblocked"} successfully`,
      );
      fetchCustomerDetails();
    } catch (error) {
      toast.error(`Failed to ${action} user`);
      console.error(error);
    } finally {
      setActionLoading(false);
    }
  };
  useEffect(() => {
    handleCustomer(id, status);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }
  console.log("status", status);

  if (!customer) {
    return (
      <div className="text-center py-20">
        <AlertCircle size={48} className="mx-auto text-slate-300 mb-4" />
        <h2 className="text-xl font-semibold text-slate-900">
          Customer Not Found
        </h2>
        <button
          onClick={() => navigate("/customers")}
          className="mt-4 text-indigo-600 font-medium hover:underline flex items-center justify-center gap-2 mx-auto"
        >
          <ArrowLeft size={16} /> Back to Customer List
        </button>
      </div>
    );
  }
  let filtering=customer?.filtering
  console.log("customer00000000000000000", customer);
  console.log("customer?.filtering?.result?.length",filtering?.result)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/customers")}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-500"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {customer.name}
            </h1>
            <p className="text-sm text-slate-500">
              Customer ID: {customer?.result?._id?.toUpperCase() || null}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              customer?.result?.accountStatus === "active"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {customer.result?.accountStatus?.toUpperCase()}
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
            {customer.result?.role?.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-start gap-6">
            <div
              className="h-24 w-24 rounded-2xl flex items-center justify-center text-white text-sm font-bold bg-gray-200 overflow-hidden"
              style={{
                backgroundImage: customer?.result?.profilePicture
                  ? `url(${customer?.result?.profilePicture?.url})`
                  : "none",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              {!customer?.result?.profilePic &&
                customer?.result?.name?.charAt(0)?.toUpperCase()}
            </div>
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Email Address
                </label>
                <p className="text-slate-900 font-medium flex items-center gap-2">
                  <Mail size={16} className="text-slate-400" />
                  {customer?.result?.email}
                  {customer?.result?.emailVerified && (
                    <CheckCircle size={14} className="text-green-500" />
                  )}
                </p>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Mobile Number
                </label>
                <p className="text-slate-900 font-medium flex items-center gap-2">
                  <Phone size={16} className="text-slate-400" />
                  {customer?.result?.phoneNumber}
                  {customer?.result?.mobileVerified && (
                    <CheckCircle size={14} className="text-green-500" />
                  )}
                </p>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Location
                </label>
                <p className="text-slate-900 font-medium flex items-center gap-2">
                  <MapPin size={16} className="text-slate-400" />
                  {customer?.result?.city}, {customer.result?.state},{" "}
                  {customer.result?.country}
                </p>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Date Joined
                </label>
                <p className="text-slate-900 font-medium flex items-center gap-2">
                  <Calendar size={16} className="text-slate-400" />
                  {customer?.result?.createdAt}
                  {/* {new Date(customer.createdAt).toLocaleDateString('en-IN', { dateStyle: 'long' })} */}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 space-y-4">
          <h3 className="font-semibold text-slate-900 flex items-center gap-2">
            <Shield size={18} className="text-indigo-600" />
            Account Metadata
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500 flex items-center gap-2">
                <Smartphone size={14} /> Source
              </span>
              <span className="font-medium text-slate-900 capitalize">
                {customer?.result?.registrationSource || "Web"}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500 flex items-center gap-2">
                <Clock size={14} /> Last Login
              </span>
              <span className="font-medium text-slate-900">
                {customer.lastLogin
                  ? new Date(customer.lastLogin).toLocaleDateString()
                  : "Never"}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500 flex items-center gap-2">
                <Globe size={14} /> Languages
              </span>
              <span className="font-medium text-slate-900">
                {customer.preferredLanguages?.join(", ") || "English"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 border-b border-slate-200">
        {[
          {
            id: "overview",
            value: "Overview",
            label: "Overview",
            icon: History,
            filterValues: "OverView",
          },
          {
            id: "bookings",
            value: "BookingHistory",
            label: "Booking History",
            icon: Calendar,
            filterValues: "Booking",
          },
          {
            id: "payments",
            value: "PaymentHistory",
            label: "Payment History",
            icon: CreditCard,
            filterValues: "Payment",
          },
          {
            id: "support",
            value: "Support",
            label: "Support & Tickets",
            icon: MessageSquare,
            filterValues: "Support",
          },
          // {
          //   id: "controls",
          //   value: "AdminControls",
          //   label: "Admin Controls",
          //   icon: Shield,
          //   filterValues: "",
          // },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={async (e) => {
              await handleCustomer(id, tab.filterValues);
              setStatus(tab.filterValues);
              // setCustomerSearch(val);
              setActiveTab(tab.id);
            }}
            className={`px-6 py-4 text-sm font-medium flex items-center gap-2 transition-all border-b-2 relative ${
              activeTab === tab.id
                ? "border-indigo-600 text-indigo-600 bg-indigo-50/30"
                : "border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50"
            }`}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}

      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 min-h-[300px]">
        {activeTab === "bookings" && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Booking ID
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Service
                  </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Record
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtering?.result?.length > 0 ? (
                 filtering?.result?.map((b) => (
                    <tr
                      key={b.id}
                      className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                    >
                      <td className="px-4 py-3 font-mono text-xs text-slate-500">
                        {b.bookingId}
                      </td>
                      <td className="px-4 py-3 text-slate-800">{b.consultation_type}</td>
                          <td className="px-4 py-3 text-slate-800">
                            <audio controls>
                              <source src={b?.audioFileRecord?.url||b.consultation_type} type="audio/mpeg" ></source>
                            </audio>
                          </td>
                      <td className="px-4 py-3 text-slate-600">{b.scheduledStartDate}</td>
                      <td className="px-4 py-3 text-slate-800">₹{b.amount}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                            b.status === "Completed"
                              ? "bg-green-100 text-green-800"
                              : b.status === "Cancelled"
                                ? "bg-red-100 text-red-800"
                                : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {b.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={5}
                      className="text-center py-16 text-slate-400"
                    >
                      No booking history found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold text-slate-900 mb-4 uppercase tracking-wider text-xs">
                Activity Summary
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100">
                  <p className="text-indigo-600 font-bold text-2xl">
                    {customer?.filtering?.totalBookings}
                  </p>
                  <p className="text-xs text-indigo-500 font-medium">
                    Total Bookings
                  </p>
                </div>
                <div className="p-4 bg-green-50 rounded-xl border border-green-100">
                  <p className="text-green-600 font-bold text-2xl">
                    ₹{customer?.filtering?.totalSpend}
                  </p>
                  <p className="text-xs text-green-500 font-medium">Spends</p>
                </div>
                <div className="p-4 bg-amber-50 rounded-xl border border-amber-100">
                  <p className="text-amber-600 font-bold text-2xl">
                    {customer?.filtering?.supportCount}
                  </p>
                  <p className="text-xs text-amber-500 font-medium">
                    Support Tickets
                  </p>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <p className="text-slate-600 font-bold text-2xl">
                    {customer?.filtering?.cancelBookings}
                  </p>
                  <p className="text-xs text-slate-500 font-medium">
                    Cancelled
                  </p>
                </div>
              </div>
            </div>
            {/* <div>
              <h4 className="font-semibold text-slate-900 mb-4 uppercase tracking-wider text-xs">
                Bio / Notes
              </h4>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 italic text-slate-500">
                {customer.bio || "No bio provided by user."}
              </div>
            </div> */}
          </div>
        )}

       

        {activeTab === "payments" && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Transaction ID
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Method
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtering?.length > 0 ? (
                  filtering.map((p) => (
                    <tr
                      key={p.id}
                      className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                    >
                      <td className="px-4 py-3 font-mono text-xs text-slate-500">
                        {p.bookingId}
                      </td>
                      <td className="px-4 py-3 text-slate-600">{p.createdAt}</td>
                      <td className="px-4 py-3 text-slate-800">{p.consultation_type}</td>
                      <td className="px-4 py-3 text-slate-800">₹{p.amount}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                            p.status === "Success"
                              ? "bg-green-100 text-green-800"
                              : p.status === "Refunded"
                                ? "bg-amber-100 text-amber-800"
                                : p.status === "Failed"
                                  ? "bg-red-100 text-red-800"
                                  : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {p.paymentStatus}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={5}
                      className="text-center py-16 text-slate-400"
                    >
                      <CreditCard
                        size={40}
                        className="mx-auto mb-3 opacity-20"
                      />
                      <p>No payment history found for this user.</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "support" && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Ticket ID
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Subject
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Created
                  </th>
                 
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {customer?.filtering?.supportResult?.length > 0 ? (
               customer?.filtering?.supportResult?.map((t) => (
                    <tr
                      key={t.id}
                      className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                    >
                      <td className="px-4 py-3 font-mono text-xs text-slate-500">
                        {t.ticketId}
                      </td>
                      <td className="px-4 py-3 text-slate-800">{t.subject}</td>
                      <td className="px-4 py-3 text-slate-600">
                        {t.createdAt}
                      </td>
                      {/* <td className="px-4 py-3">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                            t.priority === "High"
                              ? "bg-red-100 text-red-800"
                              : t.priority === "Medium"
                                ? "bg-amber-100 text-amber-800"
                                : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {t.priority}
                        </span>
                      </td> */}
                      <td className="px-4 py-3">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                            t.status === "Resolved"
                              ? "bg-green-100 text-green-800"
                              : t.status === "In Progress"
                                ? "bg-blue-100 text-blue-800"
                                : t.status === "Open"
                                  ? "bg-amber-100 text-amber-800"
                                  : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {t.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={5}
                      className="text-center py-16 text-slate-400"
                    >
                      <MessageSquare
                        size={40}
                        className="mx-auto mb-3 opacity-20"
                      />
                      <p>No support tickets raised by this user.</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* {activeTab === "controls" && (
          <div className="max-w-xl space-y-6">
            <div className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-start gap-4">
              <AlertCircle className="text-red-500 mt-1" size={24} />
              <div>
                <h4 className="font-bold text-red-900">Critical Actions</h4>
                <p className="text-sm text-red-700 mt-1 leading-relaxed">
                  Blocking a user will immediately terminate their active
                  sessions and prevent any future bookings. Use this only for
                  platform policy violations.
                </p>
                <div className="mt-4 flex gap-3">
                  {customer.accountStatus === "active" ? (
                    <button
                      onClick={() => {
                        const note = prompt("Enter reason for blocking:");
                        if (note) handleAction("block", note);
                      }}
                      disabled={actionLoading}
                      className="px-6 py-2 bg-red-600 text-white rounded-lg text-sm font-semibold hover:bg-red-700 transition-all flex items-center gap-2"
                    >
                      <Ban size={16} /> Block User Account
                    </button>
                  ) : (
                    <button
                      onClick={() => handleAction("unblock")}
                      disabled={actionLoading}
                      className="px-6 py-2 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700 transition-all flex items-center gap-2"
                    >
                      <CheckCircle size={16} /> Unblock User Account
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
              <h4 className="font-semibold text-slate-900">
                Internal Admin Remarks
              </h4>
              <textarea
                className="w-full bg-white border border-slate-300 rounded-xl p-4 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all h-32"
                placeholder="Add confidential notes about this customer (Admin only)..."
              ></textarea>
              <button className="px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-all">
                Save Notes
              </button>
            </div>
          </div>
        )} */}
      </div>
    </div>
  );
};

export default CustomerDetail;
