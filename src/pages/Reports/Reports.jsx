import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  CalendarDays,
  CheckCircle2,
  Video,
  Download,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  XCircle,
  Star,
} from "lucide-react";
import axiosInstance from "../../axios";
import { LargerSpinner, SimpleSpinner } from "../Loading";
import { useNavigate } from "react-router-dom";

// ── Helpers ──────────────────────────────────────────────────────────────────
const periodParam = (range) => {
  switch (range) {
    case "Today":
      return "today";
    case "Last 7 Days":
      return "7days";
    case "This Year":
      return "year";
    default:
      return "30days";
  }
};

// Safely convert any value (including nested objects) to a number
const safeNum = (val) => {
  if (val === null || val === undefined) return 0;
  if (typeof val === "object")
    return safeNum(val.count ?? val.value ?? val.total ?? val.totalCount ?? 0);
  const n = Number(val);
  return isNaN(n) ? 0 : n;
};

// Safely extract a change-% value (may live inside a nested object)
const safeChange = (val) => {
  if (val === null || val === undefined) return null;
  if (typeof val === "object")
    return safeChange(
      val.change ?? val.percentage ?? val.percent ?? val.growth ?? null,
    );
  const n = Number(val);
  return isNaN(n) ? null : n;
};

const getStatusStyle = (status) => {
  switch (status) {
    case "Completed":
      return "bg-emerald-100 text-emerald-700 ring-emerald-600/20";
    case "Upcoming":
      return "bg-blue-100   text-blue-700   ring-blue-600/20";
    case "Cancelled":
      return "bg-rose-100   text-rose-700   ring-rose-600/20";
    default:
      return "bg-gray-100   text-gray-700   ring-gray-600/20";
  }
};

// ── Component ─────────────────────────────────────────────────────────────────
export default function Reports() {
  const navigate=useNavigate()
  const [dateRange, setDateRange] = useState("Last 30 Days");

  // KPI
  const [kpiData, setKpiData] = useState(null);
  const [kpiLoading, setKpiLoading] = useState(true);

  // Chart
  const [volumeData, setVolumeData] = useState([]);
  const [volumeLoading, setVolumeLoading] = useState(true);

  // Top Experts
  const [topExperts, setTopExperts] = useState([]);
  const [expertsLoading, setExpertsLoading] = useState(true);

  // ── API calls ────────────────────────────────────────────────
  const fetchKPI = async (range) => {
    try {
      setKpiLoading(true);
      const resp = await axiosInstance.get("/reports/total/consulations", {
        params: { period: periodParam(range) },
      });
      console.log("[Reports] KPI response:", resp?.data);
      setKpiData(resp?.data?.data ?? resp?.data ?? null);
    } catch (err) {
      console.log("[Reports] fetchKPI error:", err);
    } finally {
      setKpiLoading(false);
    }
  };

  const fetchVolume = async (range) => {
    try {
      setVolumeLoading(true);
      const resp = await axiosInstance.get("/reports/consultation/valume", {
        params: { period: periodParam(range) },
      });
      console.log("[Reports] Volume response:", resp?.data);
      const raw = resp?.data?.data ?? resp?.data ?? [];
      setVolumeData(Array.isArray(raw) ? raw : []);
    } catch (err) {
      console.log("[Reports] fetchVolume error:", err);
    } finally {
      setVolumeLoading(false);
    }
  };

  const fetchTopExperts = async (range) => {
    try {
      setExpertsLoading(true);
      const resp = await axiosInstance.get("/reports/top/experts/", {
        params: { period: periodParam(range) },
      });
      console.log("[Reports] Top experts response:", resp?.data);
      const raw = resp?.data?.data ?? resp?.data ?? [];
      setTopExperts(Array.isArray(raw) ? raw : []);
    } catch (err) {
      console.log("[Reports] fetchTopExperts error:", err);
    } finally {
      setExpertsLoading(false);
    }
  };

  useEffect(() => {
    fetchKPI(dateRange);
    fetchVolume(dateRange);
    fetchTopExperts(dateRange);
  }, []);

  const handleDateChange = (range) => {
    setDateRange(range);
    fetchKPI(range);
    fetchVolume(range);
    fetchTopExperts(range);
  };

  // ── Derived KPI values ───────────────────────────────────────
  const totalVal = safeNum(
    kpiData?.totalConsultations ??
      kpiData?.total ??
      kpiData?.totalBookings ??
      0,
  );
  const upcomingVal = safeNum(
    kpiData?.upcomingBookings ?? kpiData?.upcoming ?? kpiData?.Upcoming ?? 0,
  );
  const completedVal = safeNum(
    kpiData?.completedSessions ?? kpiData?.completed ?? kpiData?.Completed ?? 0,
  );
  const cancelledVal = safeNum(
    kpiData?.cancelledNoShow ??
      kpiData?.cancelled ??
      kpiData?.Cancelled ??
      kpiData?.noShow ??
      0,
  );

  const totalChange = safeChange(
    kpiData?.totalConsultationsChange ??
      kpiData?.totalChange ??
      kpiData?.totalConsultations?.change ??
      null,
  );
  const upcomingChange = safeChange(
    kpiData?.upcomingChange ?? kpiData?.upcomingBookings?.change ?? null,
  );
  const completedChange = safeChange(
    kpiData?.completedChange ?? kpiData?.completedSessions?.change ?? null,
  );
  const cancelledChange = safeChange(
    kpiData?.cancelledChange ?? kpiData?.cancelledBookings?.change ?? null,
  );

  const kpiCards = [
    {
      id: 1,
      title: "Total Consultations",
      value: totalVal,
      change: totalChange,
      isPositive: (totalChange ?? 0) >= 0,
      icon: Video,
      color: "text-indigo-600",
      bg: "bg-indigo-100",
    },
    {
      id: 2,
      title: "Upcoming Bookings",
      value: upcomingVal,
      change: upcomingChange,
      isPositive: (upcomingChange ?? 0) >= 0,
      icon: CalendarDays,
      color: "text-blue-600",
      bg: "bg-blue-100",
    },
    {
      id: 3,
      title: "Completed Sessions",
      value: completedVal,
      change: completedChange,
      isPositive: (completedChange ?? 0) >= 0,
      icon: CheckCircle2,
      color: "text-emerald-600",
      bg: "bg-emerald-100",
    },
    {
      id: 4,
      title: "Cancelled / No-Show",
      value: cancelledVal,
      change: cancelledChange,
      isPositive: (cancelledChange ?? 0) >= 0,
      icon: XCircle,
      color: "text-rose-600",
      bg: "bg-rose-100",
    },
  ];

  // ── Chart helpers ─────────────────────────────────────────────
  const maxVal = Math.max(
    1,
    ...volumeData.map(
      (d) =>
        safeNum(d.video ?? d.videoCall ?? d.Video ?? 0) +
        safeNum(d.store ?? d.inStore ?? d.Store ?? d.InStore ?? 0),
    ),
  );
  // clamp 0–100 so bars never overflow their container
  const pct = (v) =>
    Math.min(100, Math.max(0, Math.round((safeNum(v) / maxVal) * 100)));

  // ── Render ────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gray-50/50 p-6 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight">
              Booking Consultations
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Monitor expert consultation appointments and performance.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <select
                value={dateRange}
                onChange={(e) => handleDateChange(e.target.value)}
                className="appearance-none rounded-lg border border-gray-200 bg-white px-4 py-2.5 pr-10 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all cursor-pointer"
              >
                <option>Today</option>
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
                <option>This Year</option>
              </select>
              <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
            </div>
            <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all">
              <Download className="h-4 w-4" />
              Export Report
            </button>
          </div>
        </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6">
          {kpiCards.map((kpi, index) => (
            <motion.div
              key={kpi.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="rounded-2xl bg-white p-6 border border-gray-100 shadow-sm relative overflow-hidden group hover:shadow-md transition-all duration-300"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">
                    {kpi.title}
                  </p>
                  <h3 className="text-3xl font-bold text-gray-900 tracking-tight">
                    {kpiLoading ? (
                      <SimpleSpinner />
                    ) : (
                      kpi.value.toLocaleString()
                    )}
                  </h3>
                </div>
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gray-50 group-hover:${kpi.bg} transition-colors duration-300`}
                >
                  <kpi.icon
                    className={`h-6 w-6 text-gray-400 group-hover:${kpi.color} transition-colors duration-300`}
                  />
                </div>
              </div>
              {!kpiLoading && kpi.change !== null && (
                <div className="mt-4 flex items-center gap-2">
                  <div
                    className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${kpi.isPositive ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}
                  >
                    {kpi.isPositive ? (
                      <ArrowUpRight className="h-3 w-3" />
                    ) : (
                      <ArrowDownRight className="h-3 w-3" />
                    )}
                    {kpi.change > 0 ? "+" : ""}
                    {kpi.change}%
                  </div>
                  <span className="text-xs text-gray-400">
                    vs previous period
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Consultation Volume Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="lg:col-span-2 rounded-2xl bg-white border border-gray-100 shadow-sm p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Consultation Volume
                </h2>
                <p className="text-sm text-gray-500">
                  Daily bookings over the selected period
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1.5 text-xs text-gray-600 font-medium">
                  <div className="w-3 h-3 rounded-full bg-indigo-500"></div>{" "}
                  Video Call
                </span>
                <span className="flex items-center gap-1.5 text-xs text-gray-600 font-medium ml-3">
                  <div className="w-3 h-3 rounded-full bg-blue-300"></div>{" "}
                  In-Store
                </span>
              </div>
            </div>

            {volumeLoading ? (
              <div className="h-72 flex items-center justify-center">
                <LargerSpinner />
              </div>
            ) : (
              <>
                {/* Chart area — overflow-hidden keeps bars inside the box */}
                <div className="h-72 w-full flex items-end gap-2 px-2 pb-4 border-b border-gray-100 relative overflow-hidden">
                  {/* Y-axis */}
                  <div className="absolute left-0 top-0 bottom-4 w-8 flex flex-col justify-between text-[10px] text-gray-400 font-medium py-2">
                    <span>{maxVal}</span>
                    <span>{Math.round(maxVal * 0.75)}</span>
                    <span>{Math.round(maxVal * 0.5)}</span>
                    <span>{Math.round(maxVal * 0.25)}</span>
                    <span>0</span>
                  </div>
                  {/* Grid lines */}
                  <div className="absolute left-8 right-0 top-0 bottom-4 flex flex-col justify-between py-2 pointer-events-none">
                    {[0, 1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="w-full border-t border-gray-100 border-dashed"
                      />
                    ))}
                  </div>
                  {/* Bars */}
                  <div className="ml-8 w-full h-full flex items-end justify-between gap-1 sm:gap-3 pt-4 cursor-pointer">
                    {volumeData.length > 0
                      ? volumeData.map((d, i) => {
                          const videoVal = safeNum(
                            d.video ?? d.videoCall ?? d.Video ?? 0,
                          );
                          const storeVal = safeNum(
                            d.store ?? d.inStore ?? d.Store ?? d.InStore ?? 0,
                          );
                          return (
                            <div
                              key={i}
                              className="w-full flex items-end justify-center h-full gap-0.5 sm:gap-1 group"
                            >
                              <motion.div
                                initial={{ height: 0 }}
                                animate={{ height: `${pct(videoVal)}%` }}
                                transition={{
                                  duration: 1,
                                  delay: 0.5 + i * 0.05,
                                  type: "spring",
                                }}
                                className="w-full bg-indigo-500 rounded-t-sm group-hover:bg-indigo-600 transition-colors relative"
                              >
                                <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] py-1 px-2 rounded whitespace-nowrap shadow-lg pointer-events-none z-50">
                                  {videoVal} Video
                                </div>
                              </motion.div>
                              <motion.div
                                initial={{ height: 0 }}
                                animate={{ height: `${pct(storeVal)}%` }}
                                transition={{
                                  duration: 1,
                                  delay: 0.6 + i * 0.05,
                                  type: "spring",
                                }}
                                className="w-full bg-blue-300 rounded-t-sm group-hover:bg-blue-400 transition-colors relative"
                              >
                                <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] py-1 px-2 rounded whitespace-nowrap shadow-lg pointer-events-none z-50">
                                  {storeVal} Store
                                </div>
                              </motion.div>
                            </div>
                          );
                        })
                      : // Fallback skeleton bars while we wait for data shape to be confirmed
                        [45, 60, 35, 80, 55, 90, 75, 50, 65, 40].map((v, i) => (
                          <div
                            key={i}
                            className="w-full flex items-end justify-center h-full gap-0.5 sm:gap-1"
                          >
                            <div
                              style={{ height: `${v}%` }}
                              className="w-full bg-indigo-200 rounded-t-sm"
                            />
                            <div
                              style={{ height: `${Math.round(v * 0.5)}%` }}
                              className="w-full bg-blue-100 rounded-t-sm"
                            />
                          </div>
                        ))}
                  </div>
                </div>

                {/* X-axis labels */}
                <div className="ml-8 w-full flex justify-between pt-3 text-[10px] sm:text-xs text-gray-400 font-medium px-2">
                  {volumeData.length > 0
                    ? volumeData
                        .filter(
                          (_, i) =>
                            i %
                              Math.max(1, Math.floor(volumeData.length / 7)) ===
                            0,
                        )
                        .map((d, i) => (
                          <span key={i}>
                            {d.label ?? d.date ?? d._id ?? ""}
                          </span>
                        ))
                    : [
                        "Mar 1",
                        "Mar 4",
                        "Mar 7",
                        "Mar 10",
                        "Mar 13",
                        "Mar 16",
                        "Mar 19",
                      ].map((l, i) => (
                        <span
                          key={i}
                          className={i % 2 !== 0 ? "hidden sm:inline" : ""}
                        >
                          {l}
                        </span>
                      ))}
                </div>
              </>
            )}
          </motion.div>

          {/* Top Experts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="rounded-2xl bg-white border border-gray-100 shadow-sm p-6 overflow-hidden flex flex-col"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-900">Top Experts</h2>
              <button onClick={()=>navigate("/experts")} className="text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors">
                View All
              </button>
            </div>

            {expertsLoading ? (
              <div className="flex-1 flex items-center justify-center">
                <LargerSpinner />
              </div>
            ) : topExperts.length === 0 ? (
              <div className="flex-1 flex items-center justify-center text-gray-400 text-sm">
                No experts found.
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto pr-1 space-y-4">
                {topExperts.map((expert, idx) => {
                  const initials =
                    expert.name
                      ?.split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2) || "?";
                  const rating = safeNum(
                    expert.rating?.avgRating ??
                      expert.avgRating ??
                      expert.rating ??
                      0,
                  );
                  const sessions = safeNum(
                    expert.totalSessions ??
                      expert.sessions ??
                      expert.bookingCount ??
                      0,
                  );
                  const specialty =
                    expert.expertise ||
                    expert.skills?.[0] ||
                    expert.category ||
                    expert.specialization ||
                    "Expert";

                  return (
                    <div
                      key={expert._id ?? idx}
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100 group"
                    >
                      <div className="flex items-center gap-3">
                        <div onClick={()=>navigate(`/experts/view/${expert.expertId}`)} className="cursor-pointer h-10 pointer w-10 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-indigo-600 font-semibold text-sm group-hover:scale-105 transition-transform overflow-hidden shrink-0">
                          {expert.profileImage ? (
                            <img
                              src={expert.profileImage}
                              alt={expert.name}
                              className="h-full w-full object-cover rounded-full"
                            />
                          ) : (
                            initials
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-gray-900 line-clamp-1">
                            {expert.name}
                          </p>
                          <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">
                            {specialty}
                          </p>
                        </div>
                      </div>
                      <div className="text-right shrink-0 ml-2">
                        <div className="flex items-center justify-end gap-1 text-sm font-bold text-gray-900">
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                          {rating > 0 ? rating.toFixed(1) : "—"}
                        </div>
                        <p className="text-xs font-medium text-gray-500 mt-0.5">
                          {sessions} sessions
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
