import { createContext, useEffect, useState } from "react";
import axiosInstance from "../../axios";
import toast from "react-hot-toast";

export const CustomerContext = createContext();

const CustomerComponent = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [searchName, setSearchName] = useState("");
  const [allCustomers, setAllCustomers] = useState([]);
  const [accountStatus, setAccountStatus] = useState("");
  const [customer, setCustomer] = useState([]);
  const [toggleLoading, setToggleLoading] = useState(null);
  const [customerErrors,setCustomererror]=useState("")
  const [status,setStatus]=useState("")

  const handleAllCustomers = async (
    page = 1,
    limit = 5,
    searchName,
    accountStatus,
  ) => {
    try {
      setLoading(true);
      setAllCustomers([])
         setCustomererror("")
      const resp = await axiosInstance.get("/customers/get/all", {
        params: {
          page,
          limit,
          searchName,
          status:accountStatus,
        },
      });

      setAllCustomers(resp?.data);
      return resp?.data?.data
    } catch (error) {
      console.log("error.handleAllCustomers", error);
      let message=error?.response?.data?.message
         console.log("error.handleAllCustomers.message", message);
      setCustomererror(message)
       setAllCustomers([])

    } finally {
      setLoading(false);
    }
  };

  const handleCustomer = async (id, status) => {
    try {
      setLoading(true);
      const resp = await axiosInstance.get(`/customers/get/${id}`, {
        params: {
         status
        },
      });

      setCustomer(resp?.data);
    } catch (error) {
      console.log("error.handleAllCustomers", error);
    } finally {
      setLoading(false);
    }
  };
  const handleUserstatus = async (id) => {
    try {
      setToggleLoading(id);
      const resp = await axiosInstance.patch(`/customers/status/${id}`);
      console.log("const",resp)
      const message = resp?.data?.message;
      console.log("resp?.data?.handleUserstatus", resp?.data);
      handleAllCustomers(page, limit, searchName, accountStatus);
      toast.success(message);
      
    } catch (error) {
      console.log("handleUserstatus.error", error);
    } finally {
      setToggleLoading(null);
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
        handleCustomer,
        handleUserstatus,
        status,setStatus,
        customerErrors,
        toggleLoading
      }}
    >
      {children}
    </CustomerContext.Provider>
  );
};

export default CustomerComponent;
