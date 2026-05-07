import React, { useContext, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  CheckCheck,
  Settings,
  AlertTriangle,
  CreditCard,
  Package,
  MoreVertical,
  X,
  Filter,
  RefreshCcw,
  UserPlus,
  ClipboardList,
} from "lucide-react";
import { NotificationChatContext } from "./NotificationContext";
import { LargerSpinner, ModernDotsLoader } from "../Loading";
import ReactPaginate from "react-paginate";
import { useNavigate } from "react-router-dom";

const notificationConfig = {
  BOOKING_STATUS: {
    icon: Package,
    color: "text-emerald-600",
  },
  REFUND_REQUEST: {
    icon: RefreshCcw,
    color: "text-red-600",
  },
  EXPERT_CREATED: {
    icon: UserPlus,
    color: "text-blue-600",
  },
  BOOKING_REQUEST: {
    icon: ClipboardList,
    color: "text-yellow-600",
  },
};
const MOCK_NOTIFICATIONS = [
  {
    id: 1,
    type: "sale",
    title: "New Order Received",
    message:
      "Order #ORD-7382 was just placed by Michael Scott. Total amount: ₹45,000.",
    time: "2 mins ago",
    isRead: false,
    icon: <Package className="w-5 h-5 text-emerald-600" />,
    iconBg: "bg-emerald-100",
  },
  {
    id: 2,
    type: "alert",
    title: "Low Inventory Alert",
    message:
      "Gold Chain (22K) is running low on stock. Only 3 items remaining.",
    time: "1 hour ago",
    isRead: false,
    icon: <AlertTriangle className="w-5 h-5 text-amber-600" />,
    iconBg: "bg-amber-100",
  },
  {
    id: 3,
    type: "payment",
    title: "Payment Failed",
    message:
      "Payment of ₹12,500 failed for Order #ORD-7379. Customer notified.",
    time: "3 hours ago",
    isRead: true,
    icon: <CreditCard className="w-5 h-5 text-rose-600" />,
    iconBg: "bg-rose-100",
  },
  {
    id: 4,
    type: "user",
    title: "New Customer Registration",
    message: "Dwight Schrute just created an account.",
    time: "5 hours ago",
    isRead: true,
    icon: <UserPlus className="w-5 h-5 text-blue-600" />,
    iconBg: "bg-blue-100",
  },
  {
    id: 5,
    type: "system",
    title: "System Update Completed",
    message:
      "The latest security patch has been successfully applied to the dashboard.",
    time: "1 day ago",
    isRead: true,
    icon: <Bell className="w-5 h-5 text-indigo-600" />,
    iconBg: "bg-indigo-100",
  },
];

export default function NotificationsData() {
  const {
    loading,
    handleAllNotifications,
    notificationDetails,
    handleMarkRead,
    markAllLoading,
    markOneLoadingId,
    page,
    limit,
    notificationread,
    setNotificationread,
    setPage,
  } = useContext(NotificationChatContext);
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const [filter, setFilter] = useState(""); // 'all' or 'unread'

  const navigate = useNavigate();

  const handleMarkAllRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, isRead: true })));
  };

  const handleMarkAsRead = (id) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, isRead: true } : n)),
    );
  };

  const handleDelete = (id) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  const filteredNotifications = notificationDetails?.result?.filter((n) => {
    if (filter === "unread") return !n.isRead;
    return true;
  });


  const handlePageClick = (data) => {
    const selectedPage = data.selected + 1;
    console.log("Clicked page:", selectedPage);
    setPage(selectedPage);

    handleAllNotifications(selectedPage, limit, "");
  };
  useEffect(() => {
    handleAllNotifications(page, limit, "");
  }, []);

  const handleNavigation = (notification) => {
    if (notification.type === "BOOKING_STATUS") {
      navigate(`/bookings/view/${notification.BookingId}`);
    } else if (notification.type === "REFUND_REQUEST") {
      navigate(`/refund`);
    } else if (notification.type === "EXPERT_CREATED") {
      navigate(`/experts/view/${notification.BookingId}`);
    } else if (notification.type === "BOOKING_REQUEST") {
      navigate(`/bookings/view/${notification.BookingId}`);
    }
  };

  console.log("   notificationDetails?.result?",   notificationDetails?.result)

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-3">
              Notifications
              {notificationDetails?.unreadCount > 0 && (
                <span className="bg-indigo-100 text-indigo-700 text-sm font-semibold px-3 py-1 rounded-full">
                  {notificationDetails?.unreadCount} new
                </span>
              )}
            </h1>
            <p className="text-gray-500 mt-1">
              Stay updated with the latest alerts and activities.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => handleMarkRead()}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-50 hover:text-indigo-600 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              <CheckCheck className="w-4 h-4" />
              Mark all as read
            </button>
          </div>
        </div>

        {/* Filters & Content Area */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Tabs */}
          <div className="border-b border-gray-100 px-6 flex items-center gap-6">
            <button
              onClick={async () => {
                setFilter("");
                await handleAllNotifications(page, limit);
              }}
              className={`py-4 text-sm font-medium transition-colors border-b-2 ${
                filter === ""
                  ? "border-indigo-600 text-indigo-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              All Notifications
            </button>
            <button
              onClick={async () => {
                setFilter("unread");
                await handleAllNotifications(page, limit, false);
              }}
              className={`py-4 text-sm font-medium transition-colors border-b-2 flex items-center gap-2 ${
              filter === "unread"
                  ? "border-indigo-600 text-indigo-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              Unread
              {notificationDetails?.unreadCount > 0 && (
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                    filter === "unread"
                      ? "bg-indigo-100 text-indigo-700"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {notificationDetails?.unreadCount}
                </span>
              )}
            </button>
          </div>

          {/* Notifications List */}
          <div className="divide-y divide-gray-50">
            <AnimatePresence>
              {loading ? (
                <div className="p-6">
                  <ModernDotsLoader />
                </div>
              ) : notificationDetails?.result?.length > 0 ? (
                notificationDetails?.result?.map((notification) => {
                  const IconComponent =
                    notificationConfig[notification.type]?.icon || Package;
                  const color =
                    notificationConfig[notification.type]?.color ||
                    "text-gray-500";
                  return (
                    <motion.div 
                      key={notification.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className={`p-6 flex items-start gap-4 transition-colors hover:bg-gray-50/80 group ${
                        !notification.isRead ? "bg-indigo-50/30" : ""
                      }`}
                    >
                      {/* Icon */}
                      <div
                        className={`flex-shrink-0 p-3 rounded-xl ${notification.iconBg}`}
                      >
                        <IconComponent className={`w-5 h-5 ${color}`} />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0" >
                        <div className="flex items-center justify-between gap-4 mb-1">
                          <h3
                            className={`text-sm font-semibold ${!notification.isRead ? "text-gray-900" : "text-gray-700"}`}
                          >
                            {notification.title}
                          </h3>
                          <span className="text-xs font-medium text-gray-400 whitespace-nowrap">
                            {notification.createdAt}
                          </span>
                        </div>
                        <p
                          className={`text-sm leading-relaxed ${!notification.isRead ? "text-gray-700" : "text-gray-500"}`}
                        >
                          {notification.message}
                        </p>

                        {/* Actions (visible on hover) */}
                        <div className="mt-3 flex items-center  cursor-pointer gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                          {notification.isRead === false && (
                            <button
                              onClick={() => handleMarkRead(notification._id)}
                              className="text-xs font-medium text-indigo-600 hover:text-indigo-800 transition-colors"
                            >
                              Mark as read
                            </button>
                          )}
                          <button onClick={()=>handleNavigation(notification)} className="text-xs  cursor-pointer font-medium text-gray-500 hover:text-gray-700 transition-colors">
                            View details
                          </button>
                        </div>
                      </div>

                      {/* Right side Actions */}
                      <div className="flex flex-col items-end gap-2 ml-4">
                        {notification.isRead === false && (
                          <div className="w-2.5 h-2.5 bg-indigo-600 rounded-full mt-1.5 shadow-sm shadow-indigo-200" />
                        )}
                        <button
                          onClick={() => handleDelete(notification.id)}
                          className="text-gray-400 hover:text-rose-500 transition-colors p-1 opacity-0 group-hover:opacity-100"
                          title="Delete notification"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  );
                })
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-12 text-center flex flex-col items-center justify-center"
                >
                  <div className="bg-gray-50 p-4 rounded-full mb-4">
                    <Bell className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-1">
                    No notifications
                  </h3>
                  <p className="text-gray-500 max-w-sm">
                    {filter === "unread"
                      ? "You've read all your notifications. You're all caught up!"
                      : "You don't have any notifications yet."}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div>
            <ReactPaginate
              previousLabel={"←"}
              nextLabel={"→"}
              breakLabel={"..."}
              pageCount={notificationDetails?.totalPages || 1}
              marginPagesDisplayed={1}
              pageRangeDisplayed={3}
              onPageChange={handlePageClick}
              forcePage={(notificationDetails?.currentPage || 1) - 1}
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
    </div>
  );
}
