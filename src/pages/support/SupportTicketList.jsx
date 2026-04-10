import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Filter,
  MoreVertical,
  Eye,
  RefreshCw,
  AlertCircle,
  User,
  MessageSquare,
  Clock,
  CheckCircle,
} from "lucide-react";
import api from "../../api/axiosInstance";
import { SupportContext } from "./SupportContext";
import ReactPaginate from "react-paginate";
import { ModernDotsLoader } from "../Loading";

// Comprehensive dummy data for testing
const DUMMY_TICKETS = [
  {
    _id: "tkt1",
    ticketId: "TKT1735460001",
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    raisedBy: { name: "Rahul Sharma", role: "user" },
    issueCategory: "booking_issue",
    subject: "Consultant did not join session",
    priority: "high",
    status: "open",
    assignedTo: null,
    lastUpdated: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    relatedBooking: { bookingId: "BK17354567890001" },
  },
  {
    _id: "tkt2",
    ticketId: "TKT1735460002",
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    raisedBy: { name: "Dr. Rajesh Verma", role: "consultant" },
    issueCategory: "payment_refund",
    subject: "Payout for last week pending",
    priority: "medium",
    status: "in_progress",
    assignedTo: { name: "Admin User" },
    lastUpdated: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    relatedTransaction: { transactionId: "PYT17354567890001" },
  },
  {
    _id: "tkt3",
    ticketId: "TKT1735460003",
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    raisedBy: { name: "Sneha Reddy", role: "user" },
    issueCategory: "technical_issue",
    subject: "Cannot upload profile picture",
    priority: "low",
    status: "resolved",
    assignedTo: { name: "Support Agent" },
    lastUpdated: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    relatedBooking: null,
  },
  {
    _id: "tkt4",
    ticketId: "TKT1735460004",
    createdAt: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
    raisedBy: { name: "Amit Kumar", role: "user" },
    issueCategory: "session_issue",
    subject: "Video quality was very poor",
    priority: "medium",
    status: "waiting_for_user",
    assignedTo: { name: "Tech Support" },
    lastUpdated: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    relatedBooking: { bookingId: "BK17354567890003" },
  },
  {
    _id: "tkt5",
    ticketId: "TKT1735460005",
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    raisedBy: { name: "Kavita Desai", role: "consultant" },
    issueCategory: "general_query",
    subject: "How to update availability?",
    priority: "low",
    status: "closed",
    assignedTo: { name: "Admin User" },
    lastUpdated: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    relatedBooking: null,
  },
];

const SupportTicketList = () => {
  const {
    page,
    totalPages,
    status,

    supportData,
    supportLoading,
    loading,
    setTotalPages,
    setStatus,
    setWalletRequest,
    walletRequest,
    setPage,
    handleAllSuppotTicketes,
    handleAdminApproval,
    setTicketName,
    ticketName,
  } = useContext(SupportContext);
  const navigate = useNavigate();
  console.log("supportData", supportData.result);
  const [tickets, setTickets] = useState([]);
  // const [loading,
  // ] = useState(true);
  const [useDummyData, setUseDummyData] = useState(true);

  // Filters
  const [filters, setFilters] = useState({
    search: "",
    status: "",
    priority: "",
    issueCategory: "",
    raisedByRole: "",
    page: 1,
    limit: 20,
  });

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value, page: 1 }));
  };
  const getStatusBadge = (status) => {
    const normalizedStatus = status?.toLowerCase().trim();

    const styles = {
      open: "bg-green-100 text-green-700", // green
      close: "bg-red-100 text-red-700", // red
      closed: "bg-red-100 text-red-700", // optional safety
    };

    return (
      <span
        className={`px-2 py-1 text-xs font-medium rounded-full ${
          styles[normalizedStatus] || styles.open
        }`}
      >
        {normalizedStatus.replace(/_/g, " ").toUpperCase()}
      </span>
    );
  };

  const handlePageClick = (data) => {
    const selectedPage = data.selected + 1;

    setPage(selectedPage);

    handleAllSuppotTicketes(selectedPage, totalPages, status, ticketName);
  };

  return (
    <div className=" bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Support Tickets</h1>
          <p className="text-sm text-gray-500">
            Manage and resolve user and consultant issues.
          </p>
        </div>
       
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="relative col-span-1 md:col-span-2">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={18}
          />
          <input
            type="text"
            name="ticketName"
            placeholder="Search tickets..."
            // value={ticketName}
            onChange={async (e) => {
              let val = e.target.value;
              await handleAllSuppotTicketes(page, totalPages, status, val);
              setTicketName(val);
            }}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>
        <select
          value={status}
          onChange={async (e) => {
            let val = e.target.value;
            await handleAllSuppotTicketes(page, totalPages, val, ticketName);
            setStatus(val);
          }}
          className="px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
        >
          <option value="">All Statuses</option>
          <option value="Open">Open</option>
          <option value="in_progress">In Progress</option>
          {/* <option value="in_progress">In Progress</option>
          <option value="resolved">Resolved</option> */}
          <option value="Close">Closed</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <th className="px-6 py-4">Ticket ID</th>
                <th className="px-6 py-4">Created On</th>
                <th className="px-6 py-4">Raised By</th>
                {/* <th className="px-6 py-4">Category</th> */}
                <th className="px-6 py-4">Subject</th>
                {/* <th className="px-6 py-4">Priority</th> */}
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {supportLoading ? (
                <tr>
                  <td
                    colSpan="8"
                    className="px-6 py-8 text-center text-gray-500"
                  >
                  <ModernDotsLoader/>
                  </td>
                </tr>
              ) : supportData?.result?.length === 0 ? (
                <tr>
                  <td
                    colSpan="8"
                    className="px-6 py-8 text-center text-gray-500"
                  >
                    No tickets found.
                  </td>
                </tr>
              ) : (
                supportData?.result?.map((ticket) => (
                  <tr
                    key={ticket._id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <span
                        onClick={() => navigate(`/support/${ticket._id}`)}
                        className="font-medium text-indigo-600 cursor-pointer hover:underline"
                      >
                        {ticket?.ticketId}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {ticket?.createdAt}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-gray-900">
                          {ticket.userId?.name || "Unknown"}
                        </span>
                        <span className="text-xs text-gray-500 capitalize">
                          {ticket.userId?.role || "user"}
                        </span>
                      </div>
                    </td>

                    <td
                      className="px-6 py-4 text-sm text-gray-900 truncate max-w-xs"
                      title={ticket.subject}
                    >
                      {ticket.subject}
                    </td>

                    <td className="px-6 py-4">
                      {getStatusBadge(ticket?.status)}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => navigate(`/support/${ticket._id}`)}
                        className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                      >
                        <Eye size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        {/* Pagination (Simplified) */}
        <div>
          <ReactPaginate
            previousLabel={"←"}
            nextLabel={"→"}
            breakLabel={"..."}
            pageCount={supportData?.totalPages || 1}
            marginPagesDisplayed={1}
            pageRangeDisplayed={3}
            onPageChange={handlePageClick}
            forcePage={(supportData?.page || 1) - 1}
            containerClassName="flex gap-2 justify-center mt-4"
            pageClassName="border rounded-md overflow-hidden"
            pageLinkClassName="px-3 py-1 block text-gray-700"
            activeClassName="bg-blue-600"
            activeLinkClassName="text-white"
            previousClassName="border rounded-md overflow-hidden"
            previousLinkClassName="px-3 py-1 block"
            nextClassName="border rounded-md overflow-hidden"
            nextLinkClassName="px-3 py-1 block"
            disabledClassName="opacity-40 cursor-not-allowed"
          />
        </div>
      </div>
    </div>
  );
};

export default SupportTicketList;
