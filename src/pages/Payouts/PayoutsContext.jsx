import { createContext, useEffect, useState } from "react";
import axiosInstance from "../../axios";

export const PayoutContext = createContext();

const PayoutComponent = ({ children }) => {
  const [payOutsData, setPayOutsData] = useState([]);
  const [payoutsLoading, setpayOutsLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(null);
  const [totalPages, setTotalPages] = useState(null);
  const [status, setStatus] = useState("");
  const [searchName, setSearchName] = useState("");

  const handleAllPayouts = async (page, totalPages, status, searchName) => {
    try {
      setpayOutsLoading(true);
      const resp = await axiosInstance.get("/expert/wallet/get", {
        params: {
          page,
          limit: totalPages,
          status,
          expertName: searchName,
        },
      });

      setPayOutsData(resp?.data);
    } catch (error) {
      console.log("error.handleAllPayouts", error);
    } finally {
      setpayOutsLoading(false);
    }
  };
  useEffect(() => {
    handleAllPayouts(page, totalPages, status, searchName);
  }, []);

  return (
    <PayoutContext.Provider
      value={{
        page,
        totalPages,
        status,
        searchName,
        payOutsData,
        payoutsLoading,
        loading,
        setTotalPages,
        setStatus,
        setSearchName,
        setPage,
        handleAllPayouts,
      }}
    >
      {children}
    </PayoutContext.Provider>
  );
};

export default PayoutComponent;
