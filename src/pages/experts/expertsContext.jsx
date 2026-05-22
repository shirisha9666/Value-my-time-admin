import { createContext, useEffect, useState } from "react";
import api from "../../api/axiosInstance";
import toast from "react-hot-toast";
import axios from "axios";
import axiosInstance from "../../axios";
import { useParams } from "react-router-dom";

export const ExpertContext = createContext();

const ExpertComponet = ({ children }) => {
  const { id } = useParams();
  console.log("userId", id);
  const [loading, setLoading] = useState(false);
  const [tagname, setTagName] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState();
  const [allExpertsData, setAllExpertsData] = useState([]);
  const [expertsError, setExpertError] = useState("");
  const [expertDetails, setExpertDetails] = useState([]);
  const [showAdharDetails, setAdharDetails] = useState([]);
  const [searchBookinid, setSearchBookingId] = useState("");
  const [expetbookings, setExpertBookings] = useState([]);
  const [expetbookingsError, setExpertBookingsError] = useState("");
  const [expertBookingLoading, setExpertBookingLoading] = useState(null);
  const [expertView, setExpertView] = useState([]);
  const [ratingData, setRatingData] = useState([]);
  const [score, setScore] = useState();
  const [kycLoading, setKycLoading] = useState(false);
  const [kycStatus, setKycStatus] = useState("");

  const handleAllExperts = async (page = 1, limit = 5, tagname) => {
    try {
      setLoading(true);
      setExpertError("");
      const response = await axiosInstance.get(
        `/experts/get/all/experts/admin`,
        {
          params: {
            page,
            limit,
            expertName: tagname,
          },
        },
      );

      setAllExpertsData(response.data);
    } catch (error) {
      let message = error?.response?.data?.message;
      toast.error(message);
      setExpertError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleAllExpertsBooking = async (
    id,
    page = 1,
    limit = 5,
    searchBookinid,
  ) => {
    try {
      setExpertBookingLoading(id);
      setExpertBookingsError("");
      const response = await axiosInstance.get(`/experts/bookings/${id}`, {
        params: {
          page,
          limit,
          search: searchBookinid,
        },
      });

      setExpertBookings(response.data);
    } catch (error) {
      let message = error?.response?.data?.message;
      console.log("message", message);

      setExpertBookingsError(message);
    } finally {
      setExpertBookingLoading(null);
    }
  };

  const handlegetExpertProfileCompletion = async (id) => {
    try {
      const resp = await axiosInstance.get(
        `/users/mobile/expert/profile/varification/${id}`,
      );

      setScore(resp.data);
    } catch (error) {
      console.log("handlegetExpertProfileCompletion.error", error);
    }
  };

  const handleAllExpertById = async (expert) => {
    setAdharDetails(expert);
    const id = expert._id;

    try {
      setLoading(true);
      setExpertError("");
      const response = await axiosInstance.get(
        `/experts/get/experts/admin/${id}`,
      );

      setExpertDetails(response.data.data);
      await handlegetExpertProfileCompletion(id);
    } catch (error) {
      let message = error?.response?.data?.message;
      toast.error(message);
      setExpertError(message);

      console.log("handleAllExperts.error", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAllExpertview = async (id) => {
    try {
      setLoading(true);
      setExpertError("");
      const response = await axiosInstance.get(`/user/dashboard/get/${id}`);
      await handlegetExpertProfileCompletion(id);

      setExpertView(response.data.result);
      setRatingData(response?.data.rating);
    } catch (error) {
      let message = error?.response?.data?.message;
    } finally {
      setLoading(false);
    }
  };

  const handleverifyWithoutKYC = async (id, status) => {
    try {
      setKycLoading(true);
      setKycStatus(status);
      const response = await axiosInstance.patch(
        `/experts/verify/experts/without-kyc/${id}`,
        { status },
      );
      await handleAllExpertview(id);

      toast.success(response.data.message || "successfully");
      console.log("Verification success", response.data.message);
    } catch (error) {
       console.log("handleverifyWithoutKYC.error", error);

  toast.error(error?.response?.data?.message || "error");
    } finally {
      setKycLoading(false);
      setKycStatus("");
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
        handleverifyWithoutKYC,
        page,
        limit,
        loading,
        expertsError,
        expertDetails,
        showAdharDetails,
        searchBookinid,
        setSearchBookingId,
        handleAllExpertsBooking,
        expetbookings,
        expetbookingsError,
        expertBookingLoading,
        expertView,
        handleAllExpertview,
        ratingData,
        score,
        handlegetExpertProfileCompletion,
        kycLoading,
        kycStatus,
      }}
    >
      {children}
    </ExpertContext.Provider>
  );
};

export default ExpertComponet;
