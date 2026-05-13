import { MessageCircle, MessageSquare } from "lucide-react";
import React, { useContext, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { BookingContext } from "./bookingContext";
import { SimpleSpinner } from "../Loading";

const BookingView = () => {
  const navigate = useNavigate();
  // Mock data for demonstration purposes
  const bookingData = {
    id: "BKG-2023-4589",
    customerName: "Jane Doe",
    customerEmail: "jane.doe@example.com",
    customerPhone: "+1 (555) 123-4567",
    expertName: "Dr. Sarah Smith",
    serviceType: "Consultation",
    date: "October 15, 2023",
    time: "10:00 AM - 11:00 AM",
    duration: "45 Minutes",
    callType: "Video Call",
    status: "Pending",
    paymentStatus: "Paid",
    amount: "$150.00",
    notes:
      "Customer is experiencing mild symptoms and needs general advice. Please refer to past medical history.",
    // Sample audio URL for demonstration
    callRecordUrl:
      "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  };

  const {
    handleBookingAdmin,
    viewBooking,
    setViewBooking,
    handleBooking,
    booking,
    bookingLoading,
  } = useContext(BookingContext);

  const { id } = useParams();
  console.log("view booking id", id);

  useEffect(() => {
    
    handleBookingAdmin(id);
  }, [id]);
  console.log("viewBooking", viewBooking);

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Booking Details
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              ID: {viewBooking?.bookingId}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span
              className={`px-4 py-1.5 rounded-full text-sm font-medium ${
                bookingData.status === "Completed"
                  ? "bg-green-50 text-green-700 border border-green-200"
                  : bookingData.status === "Pending"
                    ? "bg-yellow-50 text-yellow-700 border border-yellow-200"
                    : "bg-blue-50 text-blue-700 border border-blue-200"
              }`}
            >
              {viewBooking?.status}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Main Content - Left Column */}
          <div className="md:col-span-2 space-y-6">
            {/* Customer Information */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-indigo-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
                Customer Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-gray-500 uppercase tracking-wider font-semibold">
                    Name
                  </label>
                  <p className="text-gray-900  font-medium mt-1">
                    {bookingLoading ? (
                      <SimpleSpinner />
                    ) : (
                      viewBooking?.userId?.name
                    )}
                  </p>
                </div>

                <div>
                  <label className="text-xs text-gray-500 uppercase tracking-wider font-semibold">
                    Phone
                  </label>
                  <p className="text-gray-900 font-medium mt-1">
                    {bookingLoading ? (
                      <SimpleSpinner />
                    ) : (
                      viewBooking?.userId?.phoneNumber
                    )}
                  </p>
                </div>
              </div>
            </div>

            {/* Booking Details */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-indigo-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                Appointment Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-xs text-gray-500 uppercase tracking-wider font-semibold">
                    Expert/Service
                  </label>
                  <p className="text-gray-900 font-medium mt-1">
                    {bookingLoading ? (
                      <SimpleSpinner />
                    ) : (
                      viewBooking?.expertId?.name
                    )}
                    - {bookingData.serviceType}
                  </p>
                </div>

                <div>
                  <label className="text-xs text-gray-500 uppercase tracking-wider font-semibold">
                    Phone Number
                  </label>
                  <p className="text-gray-900 font-medium mt-1">
                    {bookingLoading ? (
                      <SimpleSpinner />
                    ) : (
                      viewBooking?.expertId?.phoneNumber
                    )}
                    - {bookingData.serviceType}
                  </p>
                </div>
                <div>
                  <label className="text-xs text-gray-500 uppercase tracking-wider font-semibold">
                    Date & Time
                  </label>
                  <p className="text-gray-900 font-medium mt-1">
                    {viewBooking?.scheduledStartDate} at{" "}
                    {viewBooking?.scheduledStartTime}
                  </p>
                </div>
                <div>
                  <label className="text-xs text-gray-500 uppercase tracking-wider font-semibold">
                    Duration
                  </label>
                  <p className="text-gray-900 font-medium mt-1">
                    {viewBooking?.callDuration || null}
                  </p>
                </div>

                <div>
                  <label className="text-xs text-gray-500 uppercase tracking-wider font-semibold">
                    Rating
                  </label>
                  <div className="flex mt-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span key={star} className="text-2xl">
                        {star <= (viewBooking?.ratingId?.rating || 0) ? (
                          <span className="text-yellow-500">★</span>
                        ) : (
                          <span className="text-gray-300">★</span>
                        )}
                      </span>
                    ))}
                  </div>
                  {/* <p className="text-gray-900 font-medium mt-1">
                    {viewBooking?.ratingId?.rating || null}
                  </p> */}
                </div>

                <div>
                  <label className="text-xs text-gray-500 uppercase tracking-wider font-semibold">
                    Message
                  </label>
                  <p className="text-gray-900 font-medium mt-1">
                    {viewBooking?.ratingId?.message || "Not mentioned"}
                  </p>
                </div>
                <div>
                  <label className="text-xs text-gray-500 uppercase tracking-wider font-semibold">
                    Call Type
                  </label>
                  <p className="text-gray-900 font-medium mt-1 flex items-center gap-1.5">
                    {viewBooking?.consultation_type === "Video" ? (
                      <svg
                        className="w-4 h-4 text-indigo-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                        />
                      </svg>
                    ) : (
                      <svg
                        className="w-4 h-4 text-indigo-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    )}
                    {viewBooking?.consultation_type}
                  </p>
                </div>
              </div>
            </div>

            {/* Call Recording Section */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-indigo-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
                  />
                </svg>
                Call Recording
              </h2>
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                <div className="flex flex-col space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-medium text-gray-900">
                        Consultation Audio Record
                      </h3>
                      <p className="text-xs text-gray-500 mt-1">
                        Recorded on {bookingData.date}
                      </p>
                    </div>
                    <div className="bg-indigo-100 p-2 rounded-full">
                      <svg
                        className="w-5 h-5 text-indigo-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"
                        />
                      </svg>
                    </div>
                  </div>
                  {viewBooking?.audioRecord?.audioFileRecord?.url ? (
                    <audio
                      controls
                      className="w-full h-12 outline-none rounded-full"
                      src={viewBooking?.audioRecord?.audioFileRecord?.url}
                    >
                      Your browser does not support the audio element.
                    </audio>
                  ) : (
                    <p className="text-gray-500 text-sm">
                      Audio file not uploaded
                    </p>
                  )}
                  {/* <audio
                    controls
                    className="w-full h-12 outline-none rounded-full"
                    src={
                      viewBooking?.audioRecord?.audioFileRecord?.url ||
                      bookingData.callRecordUrl
                    }
                  >
                    Your browser does not support the audio element.
                  </audio> */}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar - Right Column */}
          <div className="space-y-6">
            {/* Payment Summary */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-indigo-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                  />
                </svg>
                Payment Details
              </h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-gray-50">
                  <span className="text-sm text-gray-500">Service Fee</span>
                  <span className="text-sm font-medium text-gray-900">
                    ₹{viewBooking.amount}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-50">
                  <span className="text-sm text-gray-500">PlotForm Charge</span>
                  <span className="text-sm font-medium text-gray-900">20%</span>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <span className="text-base font-semibold text-gray-900">
                    Total
                  </span>
                  <span className="text-lg font-bold text-indigo-600">
                    ₹{viewBooking.amount}
                  </span>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Status</span>
                    <span
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold ${
                        viewBooking?.paymentStatus === "Paid"
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-rose-50 text-rose-600"
                      }`}
                    >
                      {viewBooking?.paymentStatus}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-indigo-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
                Actions
              </h2>
              {/* <div className="space-y-3">
                <button className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 px-4 rounded-xl text-sm font-medium transition-colors">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                    />
                  </svg>
                  Download Invoice
                </button>
                <button
                  onClick={() => navigate(`/bookings/${booking?._id}`)}
                  className="w-full flex items-center justify-center gap-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 py-2.5 px-4 rounded-xl text-sm font-medium transition-colors"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  Chat Customer
                </button>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingView;
