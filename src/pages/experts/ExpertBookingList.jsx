import React, { useContext, useEffect, useState } from "react";
import {
  Search,
  Filter,
  MoreVertical,
  Play,
  Pause,
  CheckCircle2,
  Clock,
  XCircle,
  Calendar,
  User,
  Phone,
  HeadsetIcon,
  Download,
} from "lucide-react";
import { motion } from "framer-motion";
import { ExpertContext } from "./expertsContext";
import { useNavigate, useParams } from "react-router-dom";
import { LargerSpinner, ModernDotsLoader, SimpleSpinner } from "../Loading";
import ReactPaginate from "react-paginate";

// Mock Data
const MOCK_BOOKINGS = [
  {
    id: "BKG-2026-001",
    customer: {
      name: "Aarav Patel",
      phone: "+91 98765 43210",
      email: "aarav@example.com",
    },
    expert: "Dr. Meera Sharma",
    service: "Bridal Jewellery Consultation",
    date: "2026-04-02",
    time: "10:30 AM",
    status: "confirmed",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    duration: "0:45",
  },
  {
    id: "BKG-2026-002",
    customer: {
      name: "Priya Singh",
      phone: "+91 98765 43211",
      email: "priya@example.com",
    },
    expert: "Rahul Verma",
    service: "Custom Design Meeting",
    date: "2026-04-02",
    time: "02:00 PM",
    status: "pending",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    duration: "1:20",
  },
  {
    id: "BKG-2026-003",
    customer: {
      name: "Vikram Malhotra",
      phone: "+91 98765 43212",
      email: "vikram@example.com",
    },
    expert: "Neha Kapoor",
    service: "Diamond Appraisal",
    date: "2026-04-03",
    time: "11:00 AM",
    status: "completed",
    audioUrl: null,
    duration: null,
  },
  {
    id: "BKG-2026-004",
    customer: {
      name: "Ananya Desai",
      phone: "+91 98765 43213",
      email: "ananya@example.com",
    },
    expert: "Dr. Meera Sharma",
    service: "Bridal Jewellery Consultation",
    date: "2026-04-04",
    time: "04:30 PM",
    status: "confirmed",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    duration: "0:30",
  },
  {
    id: "BKG-2026-005",
    customer: {
      name: "Rohan Gupta",
      phone: "+91 98765 43214",
      email: "rohan@example.com",
    },
    expert: "Rahul Verma",
    service: "Polki Collection Review",
    date: "2026-04-05",
    time: "01:15 PM",
    status: "cancelled",
    audioUrl: null,
    duration: null,
  },
];

const StatusBadge = ({ status }) => {
  const styles = {
    confirmed: "bg-emerald-100 text-emerald-700 border-emerald-200",
    pending: "bg-amber-100 text-amber-700 border-amber-200",
    completed: "bg-blue-100 text-blue-700 border-blue-200",
    cancelled: "bg-rose-100 text-rose-700 border-rose-200",
  };

  const icons = {
    confirmed: <CheckCircle2 className="w-3.5 h-3.5 mr-1" />,
    pending: <Clock className="w-3.5 h-3.5 mr-1" />,
    completed: <CheckCircle2 className="w-3.5 h-3.5 mr-1" />,
    cancelled: <XCircle className="w-3.5 h-3.5 mr-1" />,
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${styles[status]}`}
    >
      {icons[status]}
      {status?.charAt(0).toUpperCase() + status?.slice(1)}
    </span>
  );
};

const AudioPlayer = ({ url, duration }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = React.useRef(null);

  if (!url)
    return (
      <span className="text-gray-400 text-sm italic">No audio provided</span>
    );

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="flex items-center gap-3 bg-gray-50 px-3 py-2 rounded-lg border border-gray-100 w-full max-w-[240px]">
      <audio
        ref={audioRef}
        src={url}
        onEnded={() => setIsPlaying(false)}
        className="hidden"
      />
      <button
        onClick={togglePlay}
        className={`p-2 rounded-full transition-colors flex-shrink-0 ${isPlaying ? "bg-indigo-100 text-indigo-600" : "bg-white text-gray-600 hover:bg-gray-100 shadow-sm border border-gray-200"}`}
      >
        {isPlaying ? (
          <Pause className="w-4 h-4" />
        ) : (
          <Play className="w-4 h-4 ml-0.5" />
        )}
      </button>
      <div className="flex flex-col flex-grow min-w-0">
        <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-indigo-500 rounded-full transition-all duration-300 relative"
            style={{ width: isPlaying ? "100%" : "0%" }}
          >
            {isPlaying && (
              <motion.div
                className="absolute inset-0 bg-white/30"
                animate={{ x: ["-100%", "100%"] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              />
            )}
          </div>
        </div>
        <span className="text-[10px] text-gray-500 font-medium mt-1 truncate">
          {duration} • Voice note
        </span>
      </div>
      <button className="text-gray-400 hover:text-indigo-600 transition-colors flex-shrink-0">
        <Download className="w-4 h-4" />
      </button>
    </div>
  );
};

export default function ExpertBookingAdmin() {
  const [searchTerm, setSearchTerm] = useState("");
  const navigator=useNavigate()

  const {
    searchBookinid,
    setSearchBookingId,
    handleAllExpertsBooking,
    page,
    limit,
    expetbookings,
    loading,
    expertBookingLoading,
    expetbookingsError,
  } = useContext(ExpertContext);
  const { id } = useParams();

  const handlePageClick = (data) => {
    const selectedPage = data.selected + 1;
    handleAllExpertsBooking(id, selectedPage, limit, searchBookinid);
  };
  useEffect(() => {
    handleAllExpertsBooking(id, page, limit, searchBookinid);
  }, [id]);
  let countOfData = expetbookings?.countOfData;
  let tableData = expetbookings?.result;
  console.log("tableData", tableData);
  console.log("expetbookingsError", expetbookingsError);

  return (
    <div className="min-h-screen bg-slate-50 p-6 font-sans text-slate-900">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div >
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
              <HeadsetIcon className="w-7 h-7 text-indigo-600" />
              Expert Bookings
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Manage all your expert consultation requests and voice notes.
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              label: "Total Bookings",
              value: ` ${countOfData?.totalBookings || 0}`,
              // change: "+12%",
              color: "border-l-indigo-500",
            },
            {
              label: "Pending Conf.",
              value: ` ${countOfData?.PendingBookings || 0}`,
              // change: "-5%",
              color: "border-l-amber-500",
            },
            {
              label: "Audio Requests",
              value: ` ${countOfData?.AudioRequest || 0}`,
              // change: "+18%",
              color: "border-l-emerald-500",
            },
            {
              label: "Completed",
              value: ` ${countOfData?.completedBookings || 0}`,
              // change: "+7%",
              color: "border-l-blue-500",
            },
          ].map((stat, i) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              key={i}
              className={`bg-white p-5 rounded-xl border border-slate-200 border-l-4 shadow-sm ${stat.color}`}
            >
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-slate-900">
                  {expertBookingLoading === id ? (
                    <SimpleSpinner />
                  ) : (
                    stat?.value
                  )}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Table Controls */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row justify-between gap-4">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by ID, Customer, or Expert..."
              value={searchBookinid}
              onChange={(e) => {
                let val = e.target.value;
                handleAllExpertsBooking(id, page, limit, val);
                setSearchBookingId(val);
              }}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
            />
          </div>
          <div className="flex items-center gap-2">
            <button className="px-3 py-2 bg-slate-50 border border-slate-200 text-slate-600 rounded-lg text-sm font-medium hover:bg-slate-100 transition-colors flex items-center gap-2">
              <Filter className="w-4 h-4" />
              Filter
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto min-h-[400px]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500 font-semibold">
                  <th className="px-6 py-4">Booking Info</th>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Expert & Service</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 min-w-[250px]">Voice Note</th>
                  <th className="px-6 py-4 text-right">CallStatus</th>
                  <th className="px-6 py-4 text-right">Rating</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {expertBookingLoading ? (
                  <tr>
                    <td colSpan="100%" className="text-center py-6">
                      <div className="flex justify-center items-center">
                        <ModernDotsLoader />
                      </div>
                    </td>
                  </tr>
                ) : (
                  tableData?.map((booking, idx) => (
                    <motion.tr
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: idx * 0.05 }}
                      key={booking.bookingId}
                      className="hover:bg-slate-50/50 transition-colors group"
                    >
                      <td className="px-6 py-4 cursor-pointer" onClick={()=>navigator(`/bookings/view/:id`)}>
                        <div className="flex flex-col">
                          <span className="font-semibold text-slate-900 text-sm">
                            {booking?.bookingDetails?.bookingId}
                          </span>
                          <div className="flex items-center text-xs text-slate-500 mt-1">
                            <Calendar className="w-3 h-3 mr-1" />
                            {booking?.bookingDetails?.scheduledStartDate}
                            <span className="mx-1.5">•</span>
                            {booking?.bookingDetails?.scheduledStartTime}
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          {/* ✅ Avatar (REPLACES letter circle) */}
                          <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                            <img
                              src={
                                booking?.bookingDetails?.userId?.profilePicture
                                  ?.url
                              }
                              alt="user"
                              className="w-full h-full object-cover"
                            />
                          </div>

                          {/* ✅ User info */}
                          <div className="flex flex-col">
                            <span className="font-medium text-slate-900 text-sm">
                              {booking?.bookingDetails?.userId?.name}
                            </span>
                            <span className="text-xs text-slate-500 flex items-center mt-0.5">
                              <Phone className="w-3 h-3 mr-1" />
                              {booking?.bookingDetails?.userId?.phoneNumber}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          {/* ✅ Avatar (REPLACES letter circle) */}
                          <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                            <img
                              src={
                                booking?.bookingDetails?.expertId
                                  ?.profilePicture?.url
                              }
                              alt="user"
                              className="w-full h-full object-cover"
                            />
                          </div>

                          {/* ✅ User info */}
                          <div className="flex flex-col">
                            <span className="font-medium text-slate-900 text-sm">
                              {booking?.bookingDetails?.expertId?.name}
                            </span>
                            <span className="text-xs text-slate-500 flex items-center mt-0.5">
                              <Phone className="w-3 h-3 mr-1" />
                              {booking?.bookingDetails?.expertId?.phoneNumber}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <StatusBadge status={booking?.bookingDetails?.status} />
                      </td>
                      <td className="px-4 py-4">
                        <AudioPlayer
                          url={booking?.calls[0]?.audioFileRecord?.url}
                          duration={booking.calls[0]?.callDuration}
                        />
                      </td>
                      {/* <td className="px-6 py-4 text-right">
                        {booking.calls[0]?.callStatus}
                      </td> */}

                      <td className="px-6 py-4">
                        <StatusBadge status={booking.calls[0]?.callStatus} />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => {
                            const rating =
                              booking?.bookingDetails?.ratingId?.rating || 0;

                            let starType = "empty";

                            if (rating >= star) {
                              starType = "full";
                            } else if (rating >= star - 0.5) {
                              starType = "half";
                            }

                            return (
                              <span key={star} className="text-lg">
                                {starType === "full" && (
                                  <span className="text-yellow-400">★</span>
                                )}
                                {starType === "half" && (
                                  <span className="text-yellow-400">☆</span>
                                )}{" "}
                                {/* simple half */}
                                {starType === "empty" && (
                                  <span className="text-gray-300">★</span>
                                )}
                              </span>
                            );
                          })}
                        </div>
                      </td>
                    </motion.tr>
                  ))
                )}
                {/* 
                {tableData?.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-6 py-12 text-center text-slate-500"
                    >
                      <div className="flex flex-col items-center">
                        <Search className="w-8 h-8 text-slate-300 mb-2" />
                        <p>No bookings found</p>
                      </div>
                    </td>
                  </tr>
                )} */}

                {expetbookingsError && (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-6 py-12 text-center text-slate-500"
                    >
                      <div className="flex flex-col items-center">
                        <Search className="w-8 h-8 text-slate-300 mb-2" />
                        <p>No bookings found</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <ReactPaginate
            previousLabel={"←"}
            nextLabel={"→"}
            breakLabel={"..."}
            pageCount={expetbookings?.totalPages || 1}
            marginPagesDisplayed={1}
            pageRangeDisplayed={3}
            onPageChange={handlePageClick}
            containerClassName="flex gap-2 justify-center mt-4"
            pageClassName="border rounded-md"
            pageLinkClassName="px-3 py-1 block" // 👈 important
            activeClassName="bg-blue-600 border-blue-600"
            activeLinkClassName="text-white font-semibold" // 👈 important
            previousClassName="border rounded-md"
            previousLinkClassName="px-3 py-1 block"
            nextClassName="border rounded-md"
            nextLinkClassName="px-3 py-1 block"
            disabledClassName="opacity-40 cursor-not-allowed"
          />
          {/* <div className="border-t border-slate-200 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50/50">
            <span className="text-sm text-slate-500">
              Showing{" "}
              <span className="font-medium text-slate-900">
                {filteredBookings.length > 0 ? 1 : 0}
              </span>{" "}
              to{" "}
              <span className="font-medium text-slate-900">
                {filteredBookings.length}
              </span>{" "}
              of{" "}
              <span className="font-medium text-slate-900">
                {MOCK_BOOKINGS.length}
              </span>{" "}
              results
            </span>
            <div className="flex gap-1">
              <button
                className="px-3 py-1 border border-slate-200 rounded-md text-sm text-slate-500 hover:bg-slate-100 disabled:opacity-50"
                disabled
              >
                Prev
              </button>
              <button className="px-3 py-1 bg-indigo-600 text-white rounded-md text-sm font-medium">
                1
              </button>
              <button className="px-3 py-1 border border-slate-200 rounded-md text-sm text-slate-500 hover:bg-slate-100">
                2
              </button>
              <button className="px-3 py-1 border border-slate-200 rounded-md text-sm text-slate-500 hover:bg-slate-100 disabled:opacity-50">
                Next
              </button>
            </div>
          </div> */}
        </div>
      </div>
    </div>
  );
}
