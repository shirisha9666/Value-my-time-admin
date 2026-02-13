import { createContext, useEffect, useState } from "react";
import api from "../../api/axiosInstance";
import toast from "react-hot-toast";
import axios from "axios";

export const ExpertContext = createContext();

const ExpertComponet = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const baseURL = "https://buymytime-api.onrender.com/api";

  const [loading, setLoading] = useState(false);
  const [tagname, setTagName] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(50);
  const [allExpertsData, setAllExpertsData] = useState([]);
  const [expertsError, setExpertError] = useState("");
  const [expertDetails, setExpertDetails] = useState([]);
    const[showAdharDetails,setAdharDetails]=useState([])

  const handleAllExperts = async (page = 1, limit = 5, tagname) => {
    try {
      setLoading(true);
      setExpertError("");
      const response = await axios.get(
        `${baseURL}/experts/get/all/experts/admin`,
        {
          params: {
            page,
            limit,
            expertName: tagname,
          },
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      console.log("response.data", response.data);
      setAllExpertsData(response.data.data);
    } catch (error) {
      let message = error?.response?.data?.message;
      toast.error(message);
      setExpertError(message);
      // toast.error(message || "handleAllExperts error");
      console.log("handleAllExperts.error", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAllExpertById = async (expert) => {
    setAdharDetails(expert)
    const id = expert._id;

    try {
      setLoading(true);
      setExpertError("");
      const response = await axios.get(
        `${baseURL}/experts/get/experts/admin/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      console.log("response.data", response.data);
      setExpertDetails(response.data.data);
    } catch (error) {
      let message = error?.response?.data?.message;
      toast.error(message);
      setExpertError(message);
      // toast.error(message || "handleAllExperts error");
      console.log("handleAllExperts.error", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleAllExperts(page, limit, tagname);
  }, []);

  return (
    <ExpertContext.Provider
      value={{
        allExpertsData,
        tagname,
        setTagName,
        handleAllExperts,
        handleAllExpertById,
        page,
        limit,
        loading,
        expertsError,
        expertDetails,
        showAdharDetails,
      }}
    >
      {children}
    </ExpertContext.Provider>
  );
};

export default ExpertComponet;
