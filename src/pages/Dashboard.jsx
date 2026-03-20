import React, { useContext, useEffect } from "react";
import {
  TrendingUp,
  Users,
  DollarSign,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  Plus,
  Shield,
  FileText,
  Settings,
} from "lucide-react";
import { Link } from "react-router-dom";
import { DashboardContext } from "./dashboard/dashbordContext";
import { BookingContext } from "./bookings/bookingContext";
import { SimpleSpinner } from "./Loading";
import RevenueAnalysis from "./dashboard/RevenueAnaysis";

const StatCard = ({
  title,
  value,
  change,
  icon: Icon,
  trend,
  color,
  gradient,
}) => (
  <div className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition-all hover:shadow-lg hover:ring-indigo-100">
    <div
      className={`absolute top-0 right-0 p-4 opacity-10 transition-transform group-hover:scale-110 group-hover:rotate-12`}
    >
      <Icon size={64} className={color} />
    </div>

    <div className="flex items-center justify-between mb-4">
      <div className={`rounded-xl p-3 ${gradient} text-white shadow-md`}>
        <Icon size={22} />
      </div>
      <button className="text-slate-400 hover:text-slate-600 transition-colors">
        <MoreHorizontal size={20} />
      </button>
    </div>

    <div>
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-3xl font-bold text-slate-900 tracking-tight">
          {value}
        </span>
      </div>
    </div>

    <div className="mt-4 flex items-center text-sm">
      <span
        className={`flex items-center gap-1 font-semibold ${trend === "up" ? "text-emerald-600" : "text-rose-600"}`}
      >
        {trend === "up" ? (
          <ArrowUpRight size={16} />
        ) : (
          <ArrowDownRight size={16} />
        )}
        {change}
      </span>
      <span className="ml-2 text-slate-400">vs last month</span>
    </div>
  </div>
);

const Dashboard = () => {
  const {
    handleDashboardAnalysis,
    dashboardData,
    dashboardErrors,
    loading,
    revenue,
    revenueLoading,
    setTypeSeason,
    typeSeason,
  } = useContext(DashboardContext);
  const {
    allbookings,
    page,
    limit,
    searchInput,
    status,
    typeOfConversation,
    typeOfPayment,
    fillterDateStart,
    fillterDateEnd,
    handleAllBookings,
  } = useContext(BookingContext);
  let bookings = allbookings?.data;
  let bookingData = bookings
    ?.filter((val) => val.status === "Completed")
    .slice(0, 5);
  console.log("dashboardData", dashboardData);
  console.log("revenue",revenue)

  const totalRevenueData =
  revenue?.reduce((sum, item) => sum + (item.totalRevenue || 0), 0) || 0;

  useEffect(() => {
    handleAllBookings(
      null,
      null,
      searchInput,
      status,
      typeOfConversation,
      typeOfPayment,
      fillterDateStart,
      fillterDateEnd,
    );
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Revenue"
          value={revenueLoading?<SimpleSpinner/>:`₹${dashboardData.totalRevenue || 0}`}
          change="20.1%"
          trend="up"
          icon={DollarSign}
          color="text-indigo-600"
          gradient="bg-gradient-to-br from-indigo-500 to-indigo-600"
        />
        <StatCard
          title="Active Customers"
          value={`${dashboardData.totalCustomers || 0}`}
          change={`${dashboardData.customerGrowth || 0}%`}
          trend="up"
          icon={Users}
          color="text-purple-600"
          gradient="bg-gradient-to-br from-purple-500 to-purple-600"
        />
        <StatCard
          title="Active Experts"
          value={`${dashboardData.totalExperts}`}
          change={`${dashboardData.expertGrowth}%`}
          trend="down"
          icon={TrendingUp}
          color="text-blue-600"
          gradient="bg-gradient-to-br from-blue-500 to-blue-600"
        />
        <StatCard
          title="Booking Rate"
          value={`${dashboardData.bookingRate}%`}
          change={`${dashboardData.bookingGrowth}%`}
          trend="up"
          icon={Activity}
          color="text-emerald-600"
          gradient="bg-gradient-to-br from-emerald-500 to-emerald-600"
        />
      </div>

      {/* Quick Actions Bar */}
      {/* <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
                <QuickAction to="/consultants" icon={Plus} label="Add Consultant" color="text-indigo-600" />
                <QuickAction to="/kyc" icon={Shield} label="Verify KYC" color="text-emerald-600" />
                <QuickAction to="/bookings" icon={FileText} label="View Bookings" color="text-blue-600" />
                <QuickAction to="/settings" icon={Settings} label="Settings" color="text-slate-600" />
            </div> */}

      {/* Main Content Area */}
    
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Chart Section Placeholder */}
        <RevenueAnalysis/>
        {/* <div className="lg:col-span-2 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200/50">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-900">
              Revenue Analytics
            </h3>
            <div className="flex bg-slate-100 rounded-lg p-1">
              {["Week", "Month", "Year"].map((t) => (
                <button
                  value={typeSeason}
                  key={t}
                  onChange={(e) => {
                    let val = e.target.value;
                    handleDashboardAnalysis(val);
                    setTypeSeason(val);
                  }}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${t === "Week" ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className="h-80 flex flex-col items-center justify-center rounded-xl bg-slate-50 border border-dashed border-slate-200 text-slate-400">
            <Activity size={32} className="mb-2 opacity-50" />
            <span className="text-sm font-medium">
              Analytics Chart Visualization
            </span>
            <span className="text-xs text-slate-400 mt-1">
              (Requires Chart.js integration)
            </span>
          </div>
        </div> */}

        {/* Recent Activity / List */}
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200/50">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-900">
              Recent Bookings
            </h3>
            <Link
              to="/bookings"
              className="text-xs font-medium text-indigo-600 hover:text-indigo-700"
            >
              View All
            </Link>
          </div>

          <div className="space-y-4">
            {loading ? (
              // 🔄 Loading UI
              <div className="space-y-3">
                {[1, 2, 3, 4, 5].map((_, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-4 p-3 rounded-xl animate-pulse"
                  >
                    <div className="h-10 w-10 rounded-full bg-slate-200"></div>
                    <div className="flex-1 space-y-2">
                      <div className="h-3 bg-slate-200 rounded w-1/2"></div>
                      <div className="h-2 bg-slate-200 rounded w-1/3"></div>
                    </div>
                    <div className="h-5 w-12 bg-slate-200 rounded-full"></div>
                  </div>
                ))}
              </div>
            ) : bookingData?.length === 0 ? (
              <span>Bookings not found</span>
            ) : (
              bookingData?.map((i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group"
                >
                  <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 text-xs font-bold ring-2 ring-white shadow-sm flex-shrink-0">
                    {/* {["JD", "AS", "MK", "LR", "PT"][i - 1]} */}
                    {i.userId.name}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate">
                      {i.bookingId}
                    </p>
                    <p className="text-xs text-slate-500">
                      {i.consultation_type} •{" "}
                 
                      {i.expertProfile?.findexpert?.consultationFee?.duration}{" "}
                      mins ago
                    </p>
                  </div>
                  <div className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100 group-hover:bg-emerald-100 transition-colors">
                    {i.status}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
