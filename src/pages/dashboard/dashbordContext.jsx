import { createContext, useEffect, useState } from "react";
import axiosInstance from "../../axios";

export const DashboardContext = createContext();

const DashboardComponent = ({ children }) => {
  const [dashboardData, setDashboardData] = useState([]);
  const [dashboardErrors, setDashboardErrors] = useState([]);
  const [revenue, setRevenue] = useState([]);
  const [typeSeason, setTypeSeason] = useState("");
  const [cardLoading, setCardLoading] = useState(false);
  const [revenueLoading, setRevenueLoading] = useState(false);

  const handleDashboardRevenue = async () => {
    try {
      setDashboardErrors("");
      setCardLoading(true);

      const resp = await axiosInstance.get("/dashboard/revenue");

      setDashboardData(resp?.data);
      return resp?.data?.data;
    } catch (error) {
      console.log("error.handleDashboardRevenue", error);
      let message = error?.response?.data?.message;
      console.log("error.handleDashboardRevenue.message", message);
      setDashboardErrors(message);
      setRevenue([]);
    } finally {
      setCardLoading(false);
    }
  };

  const handleDashboardAnalysis = async (type) => {
    try {
      setDashboardErrors("");
      setRevenueLoading(true);

      const resp = await axiosInstance.get("/dashboard/analytics", {
        params: {
          type:typeSeason,
        },
      });

      setRevenue(resp?.data?.data);
      return resp?.data?.data;
    } catch (error) {
      console.log("error.handleAllCustomers", error);
      let message = error?.response?.data?.message;
      console.log("error.handleAllCustomers.message", message);
      setDashboardErrors(message);
      setRevenue([]);
    } finally {
      setRevenueLoading(false);
    }
  };
  useEffect(() => {
    handleDashboardRevenue();
    handleDashboardAnalysis(typeSeason);
  }, []);

  return (
    <DashboardContext.Provider
      value={{
        dashboardData,
        dashboardErrors,
        cardLoading,
        revenue,
        revenueLoading,
        setTypeSeason,
        typeSeason,
        handleDashboardAnalysis,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export default DashboardComponent;
