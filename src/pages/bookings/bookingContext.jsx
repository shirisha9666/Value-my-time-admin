import { createContext, useEffect, useState } from "react";
import axiosInstance from "../../axios";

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
  const [bookingErrors, setBookingErrors] = useState("");

  const handleAllBookings = async (
    page = 1,
    limit = 5,
    searchInput,
    status,
    typeOfConversation,
    typeOfPayment,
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
  useEffect(() => {
    handleAllBookings(
      page,
      limit,
      searchInput,
      status,
      typeOfConversation,
      typeOfPayment,
    );
  }, []);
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
     
   
     
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export default BookingComponent;
