import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import {
  Calendar,
  Filter,
  Search,
  Download,
  Eye,
  Flag,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
} from "lucide-react";
import api from "../../api/axiosInstance";
import { BookingContext } from "./bookingContext";
import ReactPaginate from "react-paginate";
import { exportToExcel } from "../../config/ExcelDownload";
import { ChatContext } from "../../Chat/ChatContext";
import { LargerSpinner, SimpleSpinner } from "../Loading";

const BookingList = () => {
  const navigate = useNavigate();

  const [useDummyData, setUseDummyData] = useState(false); // Toggle for dummy data

  const {
    allbookings,
    handleAllBookings,
    page,
    bookingErrors,
    limit,
    setStatus,
    setPage,
    searchInput,
    status,
    typeOfConversation,
    typeOfPayment,
    setTypeOfConversation,
    setSearchInput,
    setTtypeOfPayment,
    handleBooking,
    loading,
    filterDate,
    setFilterDate,
  } = useContext(BookingContext);
  const { chatloading, handleBookingChat, bookingChat } =
    useContext(ChatContext);

  let fillterDateEnd = filterDate.fillterDateEnd;
  let fillterDateStart = filterDate.fillterDateStart;

  const bookingtableHeaddings = [
    "Booking ID",
    "Date & Time",
    "User",
    "Consultant",
    "Type",
    "Duration",
    "Amount",
    "Payment",
    "Status",
    // "Source",
    "Actions",
  ];
  const paymentType = [
    { id: 1, name: "All Payment", value: "" },
    { id: 2, name: "Pending", value: "Pending" },
    { id: 3, name: "Upcoming", value: "Upcoming" },
    { id: 4, name: "Completed", value: "Completed" },
    { id: 5, name: "Cancelled", value: "Cancelled" },
    { id: 6, name: "Advance Paid", value: "AdvancePaid" },
    { id: 7, name: "Refunded", value: "Refunded" },
    { id: 8, name: "Fully Paid", value: "FullyPaid" },
  ];
  let bookingData = allbookings?.data;

  const handlePageClick = (data) => {
    const selectedPage = data.selected + 1;
    console.log("Clicked page:", selectedPage);
    setPage(selectedPage);

    handleAllBookings(
      selectedPage,
      limit,
      searchInput,
      status,
      typeOfConversation,
      typeOfPayment,
      fillterDateStart,
      fillterDateEnd,
    );
  };
  const handleFilterChange = (e) => {
    let { name, value } = e.target;
    setFilterDate((val) => ({
      ...val,
      [name]: value,
    }));

    
  };

  // Handle filter change

  // Get status badge color
  const getPaymentColor = (status) => {
    const colors = {
      Pending: "bg-yellow-100 text-yellow-700",
      Upcoming: "bg-blue-100 text-blue-700",
      Completed: "bg-green-100 text-green-700",
      Cancelled: "bg-red-100 text-red-700",
      AdvancePaid: "bg-orange-100 text-orange-700",
      Refunded: "bg-pink-100 text-pink-700",
      FullyPaid: "bg-emerald-100 text-emerald-700",
    };

    return colors[status] || "bg-gray-100 text-gray-700";
  };

  const getStatusColor = (status) => {
    const colors = {
      Pending: "bg-yellow-100 text-yellow-700",
      Upcoming: "bg-blue-100 text-blue-700",
      Completed: "bg-green-100 text-green-700",
      Cancelled: "bg-red-100 text-red-700",
      "Waiting-pay": "bg-orange-100 text-orange-700",
      "Expert-confirm": "bg-purple-100 text-purple-700",
    };

    return colors[status] || "bg-gray-100 text-gray-700";
  };

  // Get payment status badge
  // const getPaymentStatusBadge = (booking) => {
  //   const { advancePayment, balancePayment, refund } = booking?.payment || null;

  //   if (refund.status === "completed") {
  //     return (
  //       <span className="px-2 py-1 text-xs font-medium rounded-full bg-purple-100 text-purple-700">
  //         Refunded
  //       </span>
  //     );
  //   }

  //   if (
  //     advancePayment.status === "success" &&
  //     balancePayment.status === "success"
  //   ) {
  //     return (
  //       <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-700">
  //         Fully Paid
  //       </span>
  //     );
  //   }

  //   if (advancePayment?.status === "success") {
  //     return (
  //       <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-700">
  //         Advance Paid
  //       </span>
  //     );
  //   }

  //   return (
  //     <span className="px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-700">
  //       Failed
  //     </span>
  //   );
  // };

  const handleDownload = async () => {
    const res = await handleAllBookings(
      null,
      null,
      searchInput,
      status,
      typeOfConversation,
      typeOfPayment,
      fillterDateStart,
      fillterDateEnd,
    );
    const allbookings = res || [];
    console.log("allbookings", allbookings);

    const formattedData = allbookings?.map((c) => ({
      _id: c._id,
      bookingId: c.bookingId,
      consultation_type: c.consultation_type,
      scheduledStartDate: c.scheduledStartDate,
      scheduledStartTime: c.scheduledStartTime,
      user: c.userId.name,
      expert: c.expertId.name,

      Status: c.status,
      paymentStatus: c.paymentStatus,
    }));
    exportToExcel(formattedData, "Bookings");
    handleAllBookings(
      1,
      5,
      searchInput,
      status,
      typeOfConversation,
      typeOfPayment,
      fillterDateStart,
      fillterDateEnd,
    );
  };
  console.log("filterDate", filterDate);
  return (
    <div className="p-2 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Bookings Management
          </h2>
          <p className="text-gray-600">
            Manage and monitor all consultation bookings
          </p>
        </div>

        {/* Toggle for Dummy Data */}
        <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-lg border border-gray-200">
          <span className="text-sm text-gray-600">Mode:</span>
          <button
            onClick={() => setUseDummyData(!useDummyData)}
            className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
              useDummyData
                ? "bg-blue-100 text-blue-700"
                : "bg-green-100 text-green-700"
            }`}
          >
            {useDummyData ? "🧪 Dummy Data" : "🔌 Live API"}
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Search */}
          <div className="lg:col-span-2">
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Search by Booking ID"
                value={searchInput}
                onChange={(e) => {
                  const value = e.target.value;

                  handleAllBookings(
                    page,
                    limit,
                    value,
                    status,
                    typeOfConversation,
                    typeOfPayment,
                    fillterDateStart,
                    fillterDateEnd,
                  );
                  setSearchInput(value);
                }}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Status Filter */}
          <select
            value={status}
            onChange={async (e) => {
              const value = e.target.value;

              await handleAllBookings(
                page,
                limit,
                searchInput,
                value,
                typeOfConversation,
                typeOfPayment,
                fillterDateStart,
                fillterDateEnd,
              );
              setStatus(value);
            }}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            <option value="">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Upcoming">Upcoming</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
            <option value="Waiting-pay">Waiting-pay</option>
            <option value="Expert-confirm">Expert-confirm</option>
          </select>

          {/* Consultation Type Filter */}
          <select
            value={typeOfConversation}
            onChange={async (e) => {
              const value = e.target.value;

              await handleAllBookings(
                page,
                limit,
                searchInput,
                status,
                value,
                typeOfPayment,
                fillterDateStart,
                fillterDateEnd,
              );
              setTypeOfConversation(value);
            }}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            <option value="">All Types</option>
            <option value="Audio">Audio</option>
            <option value="Video">Video</option>
            <option value="In_Person">Personal</option>
          </select>

          {/* Payment Status Filter */}
          <select
            value={typeOfPayment}
            onChange={async (e) => {
              const value = e.target.value;

              await handleAllBookings(
                page,
                limit,
                searchInput,
                status,
                typeOfConversation,
                value,
                fillterDateStart,
                fillterDateEnd,
              );
              setTtypeOfPayment(value);
            }}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            {paymentType.map((valdata) => (
              <option key={valdata.id} value={valdata.value}>
                {valdata.name}
              </option>
            ))}
          </select>
        </div>

        {/* Date Range & Actions */}
        <div className="flex flex-wrap items-center gap-4 mt-4">
          <input
            type="date"
            name="fillterDateStart"
            value={fillterDateStart}
            onChange={(e)=>{
              
                     let val=e.target.value
              handleFilterChange(e)

               handleAllBookings(
      page,
      limit,
      searchInput,
      status,
      typeOfConversation,
      typeOfPayment,
      val,
      fillterDateEnd
      
    );
  
              
            }}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500"
          />
          <span className="text-gray-500">to</span>
          <input
            type="date"
            name="fillterDateEnd"
            value={fillterDateEnd}
            onChange={(e)=>{
              let val=e.target.value
              
              handleFilterChange(e)

               handleAllBookings(
      page,
      limit,
      searchInput,
      status,
      typeOfConversation,
      typeOfPayment,
      fillterDateStart,
      val
      
    );
              
            }}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500"
          />

          <div className="ml-auto flex gap-2">
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 px-4 py-2 text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              <Download size={18} />
              Export CSV
            </button>
          </div>
        </div>
      </div>

      {/* Bookings Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          </div>
        ) : bookingErrors ? (
          <div className="flex flex-col items-center justify-center h-64 text-gray-500">
            <AlertCircle size={48} className="mb-4" />
            <p className="text-lg">{bookingErrors}</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    {bookingtableHeaddings.map((val) => (
                      <th
                        key={val}
                        className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider"
                      >
                        {val}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {bookingData?.map((booking) => (
                    <tr
                      key={booking._id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => navigate(`/bookings/${booking._id}`)}
                            className="text-indigo-600 hover:text-indigo-800 font-medium"
                          >
                            {booking?.bookingId}
                          </button>
                          {/* {booking.admin?.flagged && (
                            <Flag size={16} className="text-red-500" />
                          )} */}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {booking?.scheduledStartDate}{" "}
                        {booking?.scheduledStartTime}
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() =>
                            navigate(`/customers/${booking?.userId?._id}`)
                          }
                          className="text-sm text-gray-900 hover:text-indigo-600"
                        >
                          {booking?.userId?.name}
                        </button>
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() =>
                            navigate(`/experts/${booking?.consultant._id}`)
                          }
                          className="text-sm text-gray-900 hover:text-indigo-600"
                        >
                          {booking?.expertId?.name || null}
                        </button>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm capitalize text-gray-700">
                          {booking?.consultation_type}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700">
                        {booking?.expertProfile?.duration} min
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        ₹{booking?.amount}
                      </td>
                      <td className="px-6 py-4 text-sm capitalize text-gray-700">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${getPaymentColor(
                            booking?.paymentStatus,
                          )}`}
                        >
                          {booking?.paymentStatus}
                        </span>
                        {/* {booking?.paymentStatus} */}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                            booking?.status,
                          )}`}
                        >
                          {booking?.status}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <button
                          onClick={async () => {
                            //                           await handleBooking(booking?._id);
                            await handleBookingChat(booking?._id);
                            navigate(`/bookings/${booking?._id}`);
                          }}
                          className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                          title="View Details"
                        >
                          {chatloading === booking?._id ? (
                            <SimpleSpinner />
                          ) : (
                            <Eye size={18} />
                          )}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div>
              <ReactPaginate
                previousLabel={"←"}
                nextLabel={"→"}
                breakLabel={"..."}
                pageCount={allbookings?.totalPages || 1}
                marginPagesDisplayed={1}
                pageRangeDisplayed={3}
                onPageChange={handlePageClick}
                forcePage={(allbookings?.currentPage || 1) - 1}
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
          </>
        )}
      </div>
    </div>
  );
};

export default BookingList;
