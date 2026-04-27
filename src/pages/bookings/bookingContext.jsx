import { createContext, useContext, useEffect, useState } from "react";
import axiosInstance from "../../axios";
import toast from "react-hot-toast";
import { ChatContext } from "../../Chat/ChatContext";

export const BookingContext = createContext();
const BookingComponent = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [searchInput, setSearchInput] = useState("");
  const [status, setStatus] = useState("");
  const [typeOfConversation, setTypeOfConversation] = useState("");
  const [typeOfPayment, setTtypeOfPayment] = useState("");
  const [allbookings, setAllBookings] = useState([]);
  const [booking, setBooking] = useState([]);
  const [bookingErrors, setBookingErrors] = useState("");
  const [bookingLoading, setBookingLoading] = useState(null);
  const [scheduleLoading, setScheduleLoading] = useState(false);
  const [statusLoading, setStatusLoading] = useState(false);
  const [viewBooking, setViewBooking] = useState([]);

  const [filterDate, setFilterDate] = useState({
    fillterDateStart: "",
    fillterDateEnd: "",
  });
  const [scheduledData, setScheduledData] = useState({
    scheduledStartDate: "",
    scheduledStartTime: "",
  });
  const [bookingStatus, setBookingStatus] = useState("");
  const { handleBookingChat } = useContext(ChatContext);

  const handleAllBookings = async (
    page = 1,
    limit = 5,
    searchInput,
    status,
    typeOfConversation,
    typeOfPayment,
    fillterDateStart,
    fillterDateEnd,
  ) => {
    try {
      setLoading(true);
      setAllBookings([]);
      setBookingErrors("");
      const resp = await axiosInstance.get("/booking/user/get", {
        params: {
          page,
          limit,
          searchInput,
          status,
          typeOfConversation,
          typeOfPayment,
          fillterDateStart,
          fillterDateEnd,
        },
      });

      setAllBookings(resp?.data);
      return resp?.data?.data;
    } catch (error) {
      console.log("error.handleAllCustomers", error);
      let message = error?.response?.data?.message;
      console.log("error.handleAllCustomers.message", message);
      setBookingErrors(message);
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async (id) => {
    try {
      setBookingLoading(id);

      const resp = await axiosInstance.get(`/booking/user/get/${id}`);

      setBooking(resp?.data);
      return resp?.data?.data;
    } catch (error) {
      console.log("error.handleAllCustomers", error);
      let message = error?.response?.data?.message;
      console.log("error.handleAllCustomers.message", message);
    } finally {
      setBookingLoading(null);
    }
  };

  const handleBookingAdmin = async (id) => {
    try {
      setBookingLoading(id);

      const resp = await axiosInstance.get(`/booking/user/get/admin/${id}`);

      setViewBooking(resp?.data);
      return resp?.data?.data;
    } catch (error) {
      console.log("error.handleAllCustomers", error);
      let message = error?.response?.data?.message;
      console.log("error.handleAllCustomers.message", message);
    } finally {
      setBookingLoading(null);
    }
  };
  // adminUpdateBookingSchedule
  const adminUpdateBookingSchedule = async (id, scheduledData) => {
    try {
      setScheduleLoading(true);

      const resp = await axiosInstance.patch(
        `/booking/user/rescheduled/${id}`,
        scheduledData,
      );
      const result = resp?.data?.message;
      await handleBookingChat(id);
      toast.success(result || "Status updated Successfully");
    } catch (error) {
      console.log("error in adminUpdateBookingSchedule", error);
    } finally {
      setScheduleLoading(false);
    }
  };

  // adminUpdateBookingStatus
  const adminUpdateBookingStatus = async (id, bookingStatus) => {
    try {
      setStatusLoading(true);
      const resp = await axiosInstance.patch(
        `/booking/user/status/update/${id}`,
        { status: bookingStatus },
      );
      const result = resp?.data?.message;

      console.log("result", resp?.data);

      await handleBookingChat(id);
      toast.success(result || "Staus updated Successfully");
    } catch (error) {
      const message = error?.response?.data?.message;
      console.log("message", message);
      toast.error(message);
      console.log("error in adminUpdateBookingSchedule", error);
    } finally {
      setStatusLoading(false);
    }
  };
  // useEffect(() => {
  //   let fillterDateEnd = filterDate.fillterDateEnd;
  //   let fillterDateStart = filterDate.fillterDateStart;
  //   handleAllBookings(
  //     page,
  //     limit,
  //     searchInput,
  //     status,
  //     typeOfConversation,
  //     typeOfPayment,
  //     fillterDateStart,
  //     fillterDateEnd,
  //   );
  // }, []);

  return (
    <BookingContext.Provider
      value={{
        searchInput,
        setSearchInput,
        status,
        setStatus,
        setPage,
        typeOfConversation,
        setTypeOfConversation,
        typeOfPayment,
        setTtypeOfPayment,
        allbookings,
        setAllBookings,
        loading,
        bookingErrors,
        setBookingErrors,
        handleAllBookings,
        scheduledData,
        setScheduledData,
        statusLoading,
        scheduleLoading,
        bookingStatus,
        setBookingStatus,
        adminUpdateBookingStatus,
        adminUpdateBookingSchedule,
        handleBooking,
        bookingLoading,
        booking,
        filterDate,
        setFilterDate,
        handleBookingAdmin,
        viewBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export default BookingComponent;
