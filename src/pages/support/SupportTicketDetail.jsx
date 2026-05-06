import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ChevronLeft,
  Clock,
  User,
  Phone,
  Mail,
  FileText,
  CreditCard,
  Send,
  Paperclip,
  Shield,
  CheckCircle,
  XOctagon,
  AlertTriangle,
  MessageSquare,
  Lock,
} from "lucide-react";
import api from "../../api/axiosInstance";
import toast from "react-hot-toast";
import { SupportContext } from "./SupportContext";
import { SimpleSpinner } from "../Loading";

const SupportTicketDetail = () => {
  const {
    handleTicket,
    page,
    totalPages,
    status,

    loading,
    setTotalPages,
    setStatus,
    ticketData,
    chatLoading,
    handleSendMessages,
    message,
    setMessage,
    handleCloseRequest,
    closerequestLoading,
  } = useContext(SupportContext);
  const { id } = useParams();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("conversation"); // conversation, notes, timeline
  const [newMessage, setNewMessage] = useState("");
  const [newInternalNote, setNewInternalNote] = useState("");
  const [useDummyData, setUseDummyData] = useState(true);

  useEffect(() => {
    handleTicket(id);
  }, []);
  console.log("ticketData", ticketData);

  if (loading)
    return (
      <div className="p-8 text-center text-gray-500">
        Loading ticket details...
      </div>
    );
  if (!ticketData)
    return (
      <div className="p-8 text-center text-gray-500">Ticket not found</div>
    );

  console.log("ticketData", ticketData);
  let messages = ticketData?.chat || [];

  return (
    <div className="p-4 md:p-6 bg-gray-50 min-h-screen">
      {/* Top Bar: Back & Title */}
      <div className="mb-6 flex items-center justify-between">
        <button
          onClick={() => navigate("/support")}
          className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ChevronLeft size={20} />
          <span className="ml-1 font-medium">Back to Tickets</span>
        </button>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setUseDummyData(!useDummyData)}
            className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${useDummyData ? "bg-indigo-100 text-indigo-700" : "bg-green-100 text-green-700"}`}
          >
            {useDummyData ? "🧪 Dummy Data" : "🔌 Live API"}
          </button>

          {/* <button
            onClick={() => handleCloseRequest(ticketData._id)}
            className={`px-4 py-2 bg-indigo-600 text-white text-sm font-medium 
              rounded-lg hover:bg-indigo-700 transition-colors ${ ticketData?.status==="Open"?"green":"red"} `}
          >
            {closerequestLoading ? <SimpleSpinner /> : ticketData?.status}
          </button> */}
          <button
            onClick={() => {
              handleCloseRequest(ticketData._id);
           
            }}
            disabled={closerequestLoading}
            className={`px-4 py-2 text-white text-sm font-medium rounded-lg transition-colors ${
              ticketData?.status === "Open"
                ? "bg-green-600 hover:bg-green-700"
                : "bg-red-600 hover:bg-red-700"
            }`}
          >
            {closerequestLoading ? <SimpleSpinner /> : ticketData?.status}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Context Links & Sender Info */}
        <div className="space-y-6">
          {/* Status Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  {ticketData?.ticketId}
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Created on {ticketData?.createdAt}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between py-3 border-t border-b border-gray-50 mb-4">
              <span className="text-sm text-gray-500">Status</span>
              <span
                className={`px-2 py-1 text-xs font-medium rounded capitalize bg-gray-100 text-gray-800`}
              >
                {ticketData.status.replace(/_/g, " ")}
              </span>
            </div>
          </div>

          {/* Sender Info */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
              Raised By
            </h3>
            <div className="flex items-center mb-4">
              <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold border border-indigo-200">
                {ticketData?.userId?.name?.charAt(0) || "U"}
              </div>
              <div className="ml-3">
                <div className="font-medium text-gray-900">
                  {ticketData?.userId?.name}
                </div>
                <div className="text-xs text-gray-500 capitalize">
                  {ticketData?.userId?.role}
                </div>
              </div>
            </div>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center gap-2">Subject</div>
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-gray-400" />{" "}
                {ticketData?.subject || "not mentioned"}
              </div>
              {/* <button className="text-indigo-600 text-xs font-medium mt-2 hover:underline"
              >

                View Full Profile
              </button> */}
            </div>
          </div>
        </div>

        {/* Right Column: Conversation & Tabs */}
        <div className="lg:col-span-2 space-y-6">
          {/* Tabs */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="flex border-b border-gray-100">
              <button
                onClick={() => setActiveTab("conversation")}
                className={`flex-1 py-4 text-sm font-medium text-center transition-colors ${activeTab === "conversation" ? "text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50/50" : "text-gray-500 hover:text-gray-700"}`}
              >
                Conversation
              </button>
            </div>

            {/* Content Area */}
            <div className="p-6 bg-gray-50/50 min-h-[500px] max-h-[700px] overflow-y-auto">
              {/* CONVERSATION TAB */}
              {activeTab === "conversation" && (
                <div className="space-y-6">
                  {messages.map((msg, index) => (
                    <div
                      key={index}
                      className={`flex ${msg.senderType === "support" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl p-4 shadow-sm ${msg.senderType === "support" ? "bg-indigo-600 text-white rounded-br-none" : "bg-white text-gray-800 rounded-bl-none border border-gray-100"}`}
                      >
                        <div className="flex items-center justify-between gap-4 mb-2">
                          <span
                            className={`text-xs font-bold ${msg.senderType === "support" ? "text-indigo-100" : "text-gray-500"}`}
                          >
                            {msg.senderType === "support"
                              ? "Support Team"
                              : ticketData?.userId?.name}
                          </span>
                          <span
                            className={`text-xs ${msg.senderType === "support" ? "text-indigo-200" : "text-gray-400"}`}
                          >
                            {msg?.createdAt}
                          </span>
                        </div>
                        <p className="text-sm leading-relaxed whitespace-pre-wrap">
                          {msg?.message}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Reply Box (Only for Conversation Tab) */}
            {activeTab === "conversation" && (
              <div className="p-4 bg-white border-t border-gray-100">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessages(id);
                  }}
                  className="relative"
                >
                  <textarea
                    value={message}
                    name="message"
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type your reply here..."
                    className="w-full border border-gray-200 rounded-xl p-4 pr-12 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none h-24 text-sm"
                  />
                  <div className="absolute bottom-3 right-3 flex gap-2">
                    <button
                      type="submit"
                      className="p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm disabled:opacity-50"
                      disabled={!message.trim()}
                    >
                      {chatLoading ? <SimpleSpinner /> : <Send size={18} />}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportTicketDetail;
