import React, { useState, useRef, useEffect, useContext } from "react";
import { BookingContext } from "./bookingContext";
import { useParams } from "react-router-dom";
import { ChatContext } from "../../Chat/ChatContext";
import axiosInstance from "../../axios";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";
import { ModernDotsLoader, SimpleSpinner } from "../Loading";

const BookingChatUI = ({ currentUserRole = "admin" }) => {
  const { id } = useParams();
  const { user } = useAuth();

  const {
    scheduledData,
    setScheduledData,
    statusLoading,
    scheduleLoading,
    bookingStatus,
    setBookingStatus,
    adminUpdateBookingStatus,
    adminUpdateBookingSchedule,
    handleBooking,
    booking,
  } = useContext(BookingContext);
  const { chatloading, handleBookingChat, bookingChat, chatError } =
    useContext(ChatContext);

      const currentUserId = user._id;
  const expertId = booking?.expertId?._id;
  const userId = booking?.userId?._id;
  const adminId = user._id;


  const [loading, setLoading] = useState(false);
  const statusMap = [
    "Pending",
    "Upcoming",
    "Completed",
    "Cancelled",
    "Waiting-pay",
    "Expert-confirm",
  ];
  // State for Chat Tab (Only relevant for Admin)
  const [activeTab, setActiveTab] = useState("user"); // "user" or "expert"

  // State for Chat
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "user",
      receiver: "admin",
      name: "John Doe (User)",
      text: "Hi, I have a question regarding my booking for the custom necklace.",
      time: "10:00 AM",
      date: "Today",
    },
    {
      id: 2,
      sender: "admin",
      receiver: "user",
      name: "Admin Support",
      text: "Hello John, we will check with the expert.",
      time: "10:02 AM",
      date: "Today",
    },
    {
      id: 3,
      sender: "expert",
      receiver: "admin",
      name: "Jane Smith (Expert)",
      text: "Hello, I'm reviewing the design requirements now.",
      time: "10:05 AM",
      date: "Today",
    },
    {
      id: 4,
      sender: "admin",
      receiver: "expert",
      name: "Admin Support",
      text: "Please let us know if the schedule needs any adjustment.",
      time: "10:10 AM",
      date: "Today",
    },
  ]);
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef(null);

  // Auto-scroll chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, activeTab]);

  // const handleSendMessage = (e) => {
  //   e.preventDefault();
  //   if (!newMessage.trim()) return;

  //   let receiver = "admin";
  //   if (currentUserRole === "admin") {
  //     receiver = activeTab;
  //   }

  //   const newMsg = {
  //     id: messages.length + 1,
  //     sender: currentUserRole,
  //     receiver: receiver,
  //     name:
  //       currentUserRole === "admin"
  //         ? "Admin Support"
  //         : currentUserRole === "expert"
  //           ? "Expert"
  //           : "User",
  //     text: newMessage,
  //     time: new Date().toLocaleTimeString([], {
  //       hour: "2-digit",
  //       minute: "2-digit",
  //     }),
  //     date: "Today",
  //   };

  //   setMessages([...messages, newMsg]);
  //   setNewMessage("");
  // };
  const receiverId =
    activeTab === "expert" ? booking?.expertId?._id : booking?.userId?._id;
    console.log("booking?.expertId?._id",booking?.expertId?._id)
      console.log("booking?.userId?._id",booking?.userId?._id)

  const handleSendMessage = async (e) => {
    try {
      e.preventDefault();
      setLoading(true);

      if (!receiverId) {
        console.error("Receiver ID not found");
        return;
      }

      const resp = await axiosInstance.post(`/user/chat/post/${id}`, {
        message: newMessage,
        receiverId,
      });
      const result = resp?.data?.message;
      await handleBookingChat(id);
      toast.success(result || "message sent successfully");
      setNewMessage("");
    } catch (error) {
      console.log("error.handleSendMessage", error);
    } finally {
      setLoading(false);
    }
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setScheduledData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };


  // const visibleMessages = bookingChat.filter((msg) => {
  //   if (activeTab === "user") {
  //     return (
  //       (String(msg.senderId) === String(adminId) &&
  //         String(msg.receiverId) === String(userId)) ||
  //       (String(msg.senderId) === String(userId) &&
  //         String(msg.receiverId) === String(adminId))
  //     );
  //   }
  //   if (activeTab === "expert") {
  //     return (
  //       (String(msg.senderId) === String(adminId) &&
  //         String(msg.receiverId) === String(expertId)) ||
  //       (String(msg.senderId) === String(expertId) &&
  //         String(msg.receiverId) === String(adminId))
  //     );
  //   }

  //   return false;
  // });



  console.log("adminId",typeof(adminId),adminId)
    console.log("userId",typeof(userId),userId)
  const visibleMessages = bookingChat.filter((msg) => {
  if (activeTab === "user") {
    return (
      (String(msg.senderId) === String(adminId) &&
        String(msg.receiverId) === String(userId)) ||
      (String(msg.senderId) === String(userId) &&
        String(msg.receiverId) === String(adminId))
    );
  }

  if (activeTab === "expert") {
    return (
      (String(msg.senderId) === String(adminId) &&
        String(msg.receiverId) === String(expertId)) ||
      (String(msg.senderId) === String(expertId) &&
        String(msg.receiverId) === String(adminId))
    );
  }

  return false;
});
  console.log("booking", booking);
  console.log("bookingChat", bookingChat);
  useEffect(() => {
    handleBooking(id);
    if (chatError) {
      return chatError;
    } else {
      handleBookingChat(id);
    }
  }, []);
  console.log("visibleMessages", visibleMessages);
  console.log("bookingChat", bookingChat);
  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 font-sans text-gray-800">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
        {/* Chat Section */}
        <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col overflow-hidden h-[800px]">
          {/* Chat Header */}
          <div className="bg-white border-b border-gray-100 z-10 sticky top-0">
            <div className="px-6 py-4 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-800">
                  Booking Id: {booking.bookingId}
                </h2>
                <p className="text-sm text-gray-500 mt-1 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span>
                  {currentUserRole === "admin"
                    ? `Chatting with ${activeTab === "user" ? "User" : "Expert"}`
                    : "Chatting with Admin"}
                </p>
              </div>
              <div className="text-xs px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-full font-medium">
                You are: {currentUserRole.toUpperCase()}
              </div>
            </div>

            {/* Admin Chat Tabs */}
            {currentUserRole === "admin" && (
              <div className="flex border-t border-gray-100">
                <button
                  onClick={async () => {
                    await handleBookingChat(id);
                    setActiveTab("user");
                  }}
                  className={`flex-1 py-3 text-sm font-medium transition-colors ${
                    activeTab === "user"
                      ? "bg-indigo-50 text-indigo-700 border-b-2 border-indigo-600"
                      : "text-gray-500 hover:bg-gray-50"
                  }`}
                >
                  Chat with User
                </button>
                <div className="w-px bg-gray-100"></div>
                <button
                  onClick={async () => {
                    await handleBookingChat(id);
                    setActiveTab("expert");
                  }}
                  className={`flex-1 py-3 text-sm font-medium transition-colors ${
                    activeTab === "expert"
                      ? "bg-indigo-50 text-indigo-700 border-b-2 border-indigo-600"
                      : "text-gray-500 hover:bg-gray-50"
                  }`}
                >
                  Chat with Expert
                </button>
              </div>
            )}
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50">
            {chatError ? (
              <div className="h-full flex items-center justify-center text-gray-400 text-sm">
                {chatError}
              </div>
            ) : null}
            {/* visibleMessages.length===0?<span>No message found</span>: */}
            {chatloading ? (
              <ModernDotsLoader />
            ) : (
              visibleMessages.map((msg, index) => {
                const isMe = msg.senderId === currentUserId;
                const isSystem =
                  msg.senderId === adminId && currentUserRole !== "admin";
                let senderName = "";

                if (msg.senderId === adminId) {
                  senderName = "Support Team";
                } else if (msg.senderId === expertId) {
                  senderName = "Expert";
                } else if (msg.senderId === userId) {
                  senderName = "User";
                }

                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}
                  >
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="text-sm font-medium text-purple-600">
                        {senderName}
                      </span>
                      <span className="text-xs text-gray-400">
                        {msg.createdAt}
                      </span>
                    </div>
                    <div
                      className={`px-5 py-3 rounded-2xl max-w-[80%] text-sm shadow-sm ${
                        isMe
                          ? "bg-indigo-600 text-white rounded-tr-none"
                          : isSystem
                            ? "bg-amber-100 text-amber-900 rounded-tl-none border border-amber-200"
                            : "bg-white text-gray-800 rounded-tl-none border border-gray-100"
                      }`}
                    >
                      {msg.message}
                    </div>
                  </div>
                );
              })
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input */}
          <div className="bg-white p-4 justify-between border-t border-gray-100">
            <form onSubmit={handleSendMessage} className="flex gap-3">
              <input
                type="text"
                placeholder={`Message ${currentUserRole === "admin" ? activeTab : "Admin"}...`}
                className="flex-1 bg-gray-50 border border-gray-200 text-gray-800 rounded-xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
              />
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white p-3 px-6 rounded-xl font-medium transition-colors shadow-sm active:scale-95 flex items-center justify-center gap-2"
              >
                {loading ? "Loading..." : "Send"}

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 transform rotate-45 -mt-1"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
              </button>
            </form>
          </div>
        </div>

        {/* Admin Actions Sidebar */}
        {currentUserRole === "admin" && (
          <div className="lg:w-[420px] flex flex-col gap-6">
            {/* Status Update Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-800">
                    Update Status
                  </h3>
                  <p className="text-xs text-gray-500">
                    Change the current booking state
                  </p>
                </div>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  adminUpdateBookingStatus(id, bookingStatus);
                }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Booking Status
                  </label>
                  <div className="relative">
                    <select
                      value={bookingStatus}
                      onChange={(e) => setBookingStatus(e.target.value)}
                      className="w-full bg-white border border-gray-200 text-gray-800 rounded-xl px-4 py-3 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer font-medium"
                    >
                      {statusMap.map((val) => (
                        <option value={val}>{val}</option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                      <svg
                        className="fill-current h-4 w-4"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                      </svg>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium transition-colors shadow-sm"
                >
                  {statusLoading ? <SimpleSpinner /> : " Apply Status Update"}
                </button>
              </form>
            </div>

            {/* Schedule Update Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-purple-600">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-800">
                    Reschedule
                  </h3>
                  <p className="text-xs text-gray-500">
                    Modify the booking date & time
                  </p>
                </div>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  adminUpdateBookingSchedule(id, scheduledData);
                }}
                className="space-y-4"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      New Date
                    </label>
                    <input
                      type="date"
                      name="scheduledStartDate"
                      value={scheduledData.scheduledStartDate}
                      onChange={handleChange}
                      className="w-full bg-white border border-gray-200 text-gray-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      New Time
                    </label>
                    <input
                      type="time"
                      name="scheduledStartTime"
                      value={scheduledData.scheduledStartTime}
                      onChange={handleChange}
                      className="w-full bg-white border border-gray-200 text-gray-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent font-medium"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-xl font-medium transition-colors shadow-sm"
                >
                  {scheduleLoading ? <SimpleSpinner /> : "Update Schedule"}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingChatUI;
