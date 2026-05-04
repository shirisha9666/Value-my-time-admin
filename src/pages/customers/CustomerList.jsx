import React, { useState, useEffect, useContext } from "react";
import {
  Search,
  Filter,
  MoreVertical,
  Eye,
  Ban,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  User,
  Mail,
  Phone,
  MapPin,
  ChartBar,
  MessageSquareShare,
} from "lucide-react";
import axiosInstance from "../../api/axiosInstance";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { CustomerContext } from "./customerContext";
import ReactPaginate from "react-paginate";
import { exportToExcel } from "../../config/ExcelDownload";
import { SimpleSpinner } from "../Loading";
import { IndivusualChatContext } from "../IndivusualChat/IndivusualChatContext";

// Dummy customer data

const CustomerList = () => {
  const {
    allCustomers,
    page,
    limit,
    searchName,
    handleAllCustomers,
    loading,
    setSearchName,
    accountStatus,
    setAccountStatus,
    handleUserstatus,
    customerErrors,
    toggleLoading,
  } = useContext(CustomerContext);
  const { chatloading, handleBookingChat, userChat, chatError } = useContext(
    IndivusualChatContext,
  );
  let customers = allCustomers?.data;
  const navigate = useNavigate();

  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
  });

  const handlePageClick = (data) => {
    const selectedPage = data.selected + 1;
    handleAllCustomers(selectedPage, limit, searchName, accountStatus);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPagination({ ...pagination, page: 1 });
    handleAllCustomers(page, limit, searchName, accountStatus);
  };

  const getStatusBadge = (status) => {
    const styles = {
      active:
        "bg-green-100 text-green-700 font-medium px-2.5 py-1 rounded-full text-xs",
      blocked:
        "bg-red-100 text-red-700 font-medium px-2.5 py-1 rounded-full text-xs",
      restricted:
        "bg-yellow-100 text-yellow-700 font-medium px-2.5 py-1 rounded-full text-xs",
    };
    return (
      <span className={styles[status] || styles.active}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };
  useEffect(() => {
    handleAllCustomers(page, limit, searchName, accountStatus);
  }, [page, limit, searchName, accountStatus]);

  const handleDownload = async () => {
    const res = await handleAllCustomers(null, null, searchName, accountStatus);
    const allCustomers = res || [];

    const formattedData = allCustomers?.map((c) => ({
      _id: c._id,
      Name: c.name,
      RegDate: c.createdAt,
      Phone: c.phoneNumber,
      Status: c.accountStatus,
    }));

    handleAllCustomers(page, limit, searchName, accountStatus);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Customers</h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage and monitor demand-side participants
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleDownload()}
            className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
          >
            Export CSV
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col md:flex-row gap-4">
        <form onSubmit={handleSearch} className="flex-1 relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            size={18}
          />
          <input
            type="text"
            placeholder="Search by name or mobile..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
            value={searchName}
            onChange={(e) => {
              let val = e.target.value;
              handleAllCustomers(page, limit, val);
              setSearchName(e.target.value);
            }}
          />
        </form>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Filter size={18} className="text-slate-500" />
            <select
              className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={accountStatus}
              onChange={(e) => {
                let val = e.target.value;
                handleAllCustomers(page, limit, searchName, val);
                setAccountStatus(val);
              }}
            >
              <option value="">All Status</option>
              <option value="active">Active</option>
              <option value="blocked">Blocked</option>
              {/* <option value="restricted">Restricted</option> */}
            </select>
          </div>
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  User Details
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Contact
                </th>
                {/* <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Location</th> */}
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Reg. Date
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12">
                    <div className="flex flex-col items-center justify-center gap-3 text-slate-600">
                      <div className="animate-spin rounded-full h-8 w-8 border-2 border-slate-300 border-t-indigo-600"></div>
                      <span className="text-sm font-medium">
                        Loading customers...
                      </span>
                    </div>
                  </td>
                </tr>
              ) : customers?.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-12 text-center text-slate-500"
                  >
                    No customers found matching your criteria.
                  </td>
                </tr>
              ) : customerErrors ? (
                <tr key="error">
                  <td
                    colSpan="5"
                    className="text-center py-6 text-red-600 font-medium"
                  >
                    {customerErrors}
                  </td>
                </tr>
              ) : (
                customers?.map((customer) => (
                  <tr
                    key={customer._id}
                    className="hover:bg-slate-50 transition-colors group"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold border border-slate-200">
                          {customer?.name?.charAt(0).toUpperCase() || ""}
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-slate-900">
                            {customer?.name}
                          </div>
                          <div className="text-xs text-slate-500">
                            ID: {customer?._id.slice(-8).toUpperCase()}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-slate-600 flex flex-col gap-1">
                        <span className="flex items-center gap-1.5">
                          <Mail size={14} className="text-slate-400" />{" "}
                          {customer?.email}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Phone size={14} className="text-slate-400" />{" "}
                          {customer?.phoneNumber}
                        </span>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-600">
                      {customer?.createdAt}
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(customer?.accountStatus || "active")}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button  
                          onClick={ () => {
                     
                            navigate(`/chat/${customer?.name}/${customer?._id}`);
                          }}
                          className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                          title="View Details"
                        >
                          
                          <MessageSquareShare size={18} />
                        </button>
                        <button
                          onClick={() =>
                            navigate(`/customers/${customer?._id}`)
                          }
                          className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                          title="View Details"
                        >
                          <Eye size={18} />
                        </button>
                        {customer.accountStatus === "blocked" ? (
                          <button
                            onClick={() => handleUserstatus(customer._id)}
                            className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all"
                            title="Unblock User"
                          >
                            <CheckCircle size={18} />
                          </button>
                        ) : (
                          <button
                            onClick={() => handleUserstatus(customer._id)}
                            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                            title="Block User"
                          >
                            {toggleLoading === customer._id ? (
                              <SimpleSpinner />
                            ) : (
                              <Ban size={18} />
                            )}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <ReactPaginate
          previousLabel={"←"}
          nextLabel={"→"}
          breakLabel={"..."}
          pageCount={allCustomers?.totalPages || 1}
          marginPagesDisplayed={1}
          pageRangeDisplayed={3}
          onPageChange={handlePageClick}
          containerClassName="flex gap-2 justify-center mt-4"
          pageClassName="border rounded-md"
          pageLinkClassName="px-3 py-1 block" // 👈 important
          activeClassName="bg-blue-600 border-blue-600"
          activeLinkClassName="text-white font-semibold" // 👈 important
          previousClassName="border rounded-md"
          previousLinkClassName="px-3 py-1 block"
          nextClassName="border rounded-md"
          nextLinkClassName="px-3 py-1 block"
          disabledClassName="opacity-40 cursor-not-allowed"
        />
      </div>
    </div>
  );
};

export default CustomerList;
