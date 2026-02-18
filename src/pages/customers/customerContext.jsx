import { createContext, useEffect, useState } from "react";
import axiosInstance from "../../axios";

export const CustomerContext = createContext();

const CustomerComponent = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [searchName, setSearchName] = useState("");
  const [allCustomers, setAllCustomers] = useState([]);
  const [accountStatus, setAccountStatus] = useState("");
  const [customer,setCustomer]=useState([])
  const[customerSearch,setCustomerSearch]=useState("")

  const handleAllCustomers = async (
    page = 1,
    limit = 5,
    searchName,
    accountStatus,
  ) => {
    try {
      setLoading(true);
      const resp = await axiosInstance.get("/customers/get/all", {
        params: {
          page,
          limit,
          searchName,
          accountStatus,
        },
      });

      setAllCustomers(resp?.data);
    } catch (error) {
      console.log("error.handleAllCustomers", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCustomer = async (id,searchName) => {
    try {
      setLoading(true);
      const resp = await axiosInstance.get(`/customers/get/${id}`, {
        params: {
          searchName,
        },
      });

      setCustomer(resp?.data);
    } catch (error) {
      console.log("error.handleAllCustomers", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleAllCustomers(page, limit, searchName, accountStatus);
  }, []);

  return (
    <CustomerContext.Provider
      value={{
        allCustomers,
        loading,
        handleAllCustomers,
        page,
        limit,
        searchName,
        setSearchName,
        accountStatus,
        setAccountStatus,
        customer,
        handleCustomer
      }}
    >
      {children}
    </CustomerContext.Provider>
  );
};

export default CustomerComponent;
