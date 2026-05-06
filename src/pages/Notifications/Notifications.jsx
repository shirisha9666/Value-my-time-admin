import React, { useState, useEffect, useCallback, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  BellOff,
  Calendar,
  RefreshCw,
  User,
  CreditCard,
  CheckCheck,
  Clock,
  ChevronRight,
  MessageCircle,
  DollarSign,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../axios";
import { LargerSpinner } from "../Loading";
import { BookingContext } from "../bookings/bookingContext";

// ── Type normaliser ────────────────────────────────────────────────────────────
// Handles "REFUND_REQUEST", "BOOKING_REQUEST", "profile", "booking", etc.
const normaliseType = (raw) => {
  if (!raw) return "general";
  const s = raw.toLowerCase();
  if (s.includes("refund")) return "refund";
  if (s.includes("booking")) return "booking";
  if (s.includes("payment")) return "payment";
  if (s.includes("profile") || s.includes("expert")) return "expert";
  if (s.includes("support")) return "support";
  return "general";
};

// ── Type display config ────────────────────────────────────────────────────────
const TYPE_CONFIG = {
  booking: {
    label: "Booking",
    bgColor: "bg-indigo-100",
    textColor: "text-indigo-700",
    dotColor: "bg-indigo-500",
    icon: Calendar,
  },
  refund: {
    label: "Refund",
    bgColor: "bg-rose-100",
    textColor: "text-rose-700",
    dotColor: "bg-rose-500",
    icon: CreditCard,
  },
  payment: {
    label: "Payment",
    bgColor: "bg-emerald-100",
    textColor: "text-emerald-700",
    dotColor: "bg-emerald-500",
    icon: DollarSign,
  },
  expert: {
    label: "Expert",
    bgColor: "bg-purple-100",
    textColor: "text-purple-700",
    dotColor: "bg-purple-500",
    icon: User,
  },
  support: {
    label: "Support",
    bgColor: "bg-sky-100",
    textColor: "text-sky-700",
    dotColor: "bg-sky-500",
    icon: MessageCircle,
  },
  general: {
    label: "General",
    bgColor: "bg-gray-100",
    textColor: "text-gray-600",
    dotColor: "bg-gray-400",
    icon: Bell,
  },
};

const getConfig = (rawType) =>
  TYPE_CONFIG[normaliseType(rawType)] ?? TYPE_CONFIG.general;

// ── Navigation resolver ────────────────────────────────────────────────────────
// API fields: BookingId (capital B), receiverId, senderId
const resolveNavPath = (notification) => {
  const type = normaliseType(notification.type);
  const bookingId = notification.BookingId ?? notification.bookingId ?? null;
  const receiverId = notification.receiverId ?? null; // used for expert/profile nav
  const supportId = notification.supportId ?? null;

  if (type === "refund" && bookingId) return `/bookings/view/${bookingId}`;
  if (type === "booking" && bookingId) return `/bookings/${bookingId}`;
  if (type === "expert" && receiverId) return `/experts/view/${receiverId}`;
  if (type === "support" && supportId) return `/support/${supportId}`;
  if (type === "payment") return `/transactions`;
  // fallback — if we have any BookingId, open the booking
  if (bookingId) return `/bookings/${bookingId}`;
  return null;
};

// ── Relative time ──────────────────────────────────────────────────────────────
// Handles ISO dates AND pre-formatted strings like "04 Mar 2026 12:10 pm"
const formatRelativeTime = (dateStr) => {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return String(dateStr); // already human-readable
  const diff = Math.floor((Date.now() - date.getTime()) / 1000);
  if (diff < 60) return "Just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const isUnread = (n) => !n.isRead && !n.read;

const FILTER_KEYS = [
  "all",
  "booking",
  "refund",
  "payment",
  "expert",
  "support",
];

// ── Component ──────────────────────────────────────────────────────────────────
export default function Notifications() {
  const { handleBookingAdmin } = useContext(BookingContext);
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("all");
  const [markingAll, setMarkingAll] = useState(false);

  // ── Fetch + auto-mark-read on mount ─────────────────────────────────────────
  const fetchNotifications = useCallback(async (markRead = false) => {
    try {
      setLoading(true);
      const resp = await axiosInstance.get("/notifications/all");
      // API shape: { message: "...", result: [...] }
      const raw = resp?.data?.result ?? resp?.data?.data ?? resp?.data ?? [];
      const list = Array.isArray(raw) ? raw : [];
      setNotifications(list);

      // If called on mount (markRead=true), mark all unread → read in the background
      if (markRead) {
        const hasUnread = list.some(isUnread);
        if (hasUnread) {
          // Optimistic UI update first — API call in background
          setNotifications(
            list.map((n) => ({ ...n, isRead: true, read: true })),
          );
          axiosInstance.patch("/notifications/read-all").catch(() => {});
        }
      }
    } catch (err) {
      console.log("[Notifications] fetch error:", err);
      setNotifications([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // On mount: fetch and immediately mark all as read (resets badge in header)
  useEffect(() => {
    fetchNotifications(true);
  }, [fetchNotifications]);

  // Manual refresh — fetch fresh data without auto-marking (re-shows current state)
  const handleRefresh = () => fetchNotifications(false);

  // ── Manual "mark all read" button ────────────────────────────────────────────
  const handleMarkAllRead = async () => {
    try {
      setMarkingAll(true);
      await axiosInstance.patch("/notifications/read-all");
      setNotifications((prev) =>
        prev.map((n) => ({ ...n, isRead: true, read: true })),
      );
    } catch (err) {
      console.log("[Notifications] mark-all-read error:", err);
    } finally {
      setMarkingAll(false);
    }
  };

  // ── Individual notification click ─────────────────────────────────────────
  const handleClick = async (notification) => {
    // Mark as read (already done on mount, but handle re-opened cases)
    if (isUnread(notification)) {
      try {
        await axiosInstance.patch(`/notifications/read/${notification._id}`);
        setNotifications((prev) =>
          prev.map((n) =>
            n._id === notification._id ? { ...n, isRead: true, read: true } : n,
          ),
        );
      } catch (_) {
        /* silent */
      }
    }
    const path = resolveNavPath(notification);
    if (path) navigate(path);
  };

  // ── Derived values ────────────────────────────────────────────────────────
  const unreadCount = notifications.filter(isUnread).length;

  const filtered =
    activeFilter === "all"
      ? notifications
      : notifications.filter((n) => normaliseType(n.type) === activeFilter);

  const visibleFilters = FILTER_KEYS.filter(
    (k) =>
      k === "all" || notifications.some((n) => normaliseType(n.type) === k),
  );

  console.log("notifications",notifications)
  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gray-50/50 p-6 md:p-8 font-sans">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Page header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight">
              Notifications
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              {loading
                ? "Loading…"
                : unreadCount > 0
                  ? `${unreadCount} unread notification${unreadCount !== 1 ? "s" : ""}`
                  : "All caught up — nothing unread"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleRefresh}
              disabled={loading}
              title="Refresh"
              className="p-2.5 text-gray-400 hover:text-gray-700 hover:bg-white rounded-xl border border-gray-200 shadow-sm transition-all disabled:opacity-50"
            >
              <RefreshCw
                className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
              />
            </button>
            {unreadCount > 0 && (
              <button
                onClick={handleMarkAllRead}
                disabled={markingAll}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 disabled:opacity-60 shadow-sm transition-all"
              >
                <CheckCheck className="h-4 w-4" />
                {markingAll ? "Marking…" : "Mark all read"}
              </button>
            )}
          </div>
        </div>

        {/* Filter tabs */}
        {!loading && notifications.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap">
            {visibleFilters.map((key) => {
              const count =
                key === "all"
                  ? notifications.length
                  : notifications.filter((n) => normaliseType(n.type) === key)
                      .length;
              const label =
                key === "all"
                  ? "All"
                  : key === "refund"
                    ? "Refunds"
                    : key === "booking"
                      ? "Bookings"
                      : key === "payment"
                        ? "Payments"
                        : key === "expert"
                          ? "Experts"
                          : key === "support"
                            ? "Support"
                            : key;
              return (
                <button
                  key={key}
                  onClick={() => setActiveFilter(key)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    activeFilter === key
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  {label}
                  <span
                    className={`ml-1.5 px-1.5 py-0.5 rounded-full text-xs font-medium ${
                      activeFilter === key
                        ? "bg-white/25 text-white"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Notification list */}
        <div className="space-y-2">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <LargerSpinner />
            </div>
          ) : filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center py-20 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                <BellOff className="w-8 h-8 text-gray-300" />
              </div>
              <p className="text-base font-semibold text-gray-500">
                No notifications here
              </p>
              <p className="text-sm text-gray-400 mt-1">
                {activeFilter === "all"
                  ? "Check back later for updates."
                  : `No ${activeFilter} notifications found.`}
              </p>
            </motion.div>
          ) : (
            <AnimatePresence>
              {filtered.map((notification, index) => {
                const cfg = getConfig(notification.type);
                const TypeIcon = cfg.icon;
                const unread = isUnread(notification);
                const hasNav = !!resolveNavPath(notification);
                // API body text is in "message" field
                const bodyText =
                  notification.message ?? notification.description ?? "";

                return (
                  <motion.div
                    key={notification._id ?? index}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ delay: Math.min(index * 0.04, 0.3) }}
                    onClick={() => handleClick(notification)}
                    className={`relative flex items-start gap-4 p-4 rounded-2xl border transition-all duration-200 group ${
                      unread
                        ? "bg-indigo-50/70 border-indigo-100 hover:bg-indigo-50"
                        : "bg-white border-gray-100 hover:bg-gray-50/80"
                    } ${hasNav ? "cursor-pointer" : "cursor-default"}`}
                  >
                    {/* Unread dot indicator */}
                    {unread && (
                      <span
                        className={`absolute top-4 right-4 h-2 w-2 rounded-full ${cfg.dotColor}`}
                      />
                    )}

                    {/* Type icon */}
                    <div
                      className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${cfg.bgColor}`}
                    >
                      <TypeIcon className={`w-5 h-5 ${cfg.textColor}`} />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0 pr-5">
                      {/* Title + Time */}
                      <div className="flex items-start justify-between gap-3 flex-wrap">
                        <p
                          className={`text-sm font-semibold line-clamp-1 ${
                            unread ? "text-gray-900" : "text-gray-700"
                          }`}
                        >
                          {notification.title || "Notification"}
                        </p>
                        <span className="text-xs text-gray-400 flex items-center gap-1 shrink-0">
                          <Clock className="w-3 h-3" />
                          {formatRelativeTime(notification.createdAt)}
                        </span>
                      </div>

                      {/* Description */}
                      {bodyText ? (
                        <p className="text-sm text-gray-500 mt-1 line-clamp-2 leading-relaxed">
                          {bodyText}
                        </p>
                      ) : null}

                      {/* Type badge + navigate hint */}
                      <div className="flex items-center gap-2 mt-2.5 flex-wrap">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${cfg.bgColor} ${cfg.textColor}`}
                        >
                          {cfg.label}
                        </span>
                        {hasNav && (
                          <span className="text-xs text-indigo-500 flex items-center gap-0.5 group-hover:text-indigo-700 transition-colors">
                            View details <ChevronRight className="w-3 h-3" />
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          )}
        </div>
      </div>
    </div>
  );
}
