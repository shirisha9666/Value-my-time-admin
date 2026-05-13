import React, { useContext, useState } from "react";
import {
  Eye,
  CheckCircle,
  XCircle,
  Search,
  Filter,
  Ban,
  MoreHorizontal,
  CircleUser,
  UserPen,
  MessageSquareShare,
} from "lucide-react";
import Modal from "../components/Modal";
import AdharPopUp from "./experts/AdharPopUp";
import { ExpertContext } from "./experts/expertsContext";
import ReactPaginate from "react-paginate";
import { useNavigate } from "react-router-dom";
import { ModernDotsLoader, SimpleSpinner } from "./Loading";

const Experts = () => {
  const {
    allExpertsData,
    tagname,
    setTagName,
    handleAllExperts,
    page,
    limit,
    loading,
    expertsError,
    setLoading,
    handleAllExpertById,
    searchBookinid,
    setSearchBookingId,
    expertBookingLoading,
    handleAllExpertsBooking,
    handleAllExpertview,
    handlegetExpertProfileCompletion,
    score,
  } = useContext(ExpertContext);
  const navigator = useNavigate();

  const [expertviewLoading, setExpertViewLoading] = useState(null);
  const [experts, setExperts] = useState([
    {
      id: 1,
      name: "Alice Freeman",
      expertise: "Legal Consultant",
      status: "Verified",
      email: "alice@example.com",
    },
    {
      id: 2,
      name: "Bob Smith",
      expertise: "Financial Advisor",
      status: "Pending",
      email: "bob.smith@finance.com",
    },
    {
      id: 3,
      name: "Charlie Kim",
      expertise: "Yoga Instructor",
      status: "Rejected",
      email: "charlie@yoga.com",
    },
    {
      id: 4,
      name: "Diana Prince",
      expertise: "Career Coach",
      status: "Pending",
      email: "diana@career.com",
    },
    {
      id: 5,
      name: "Evan Wright",
      expertise: "Tech Mentor",
      status: "Verified",
      email: "evan@tech.com",
    },
  ]);

  const [selectedExpert, setSelectedExpert] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (expert) => {
    setSelectedExpert(expert);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedExpert(null);
  };

  const updateStatus = (id, newStatus) => {
    setExperts(
      experts.map((exp) =>
        exp.id === id ? { ...exp, status: newStatus } : exp,
      ),
    );
    handleCloseModal();
  };

  const handlePageClick = (data) => {
    const selectedPage = data.selected + 1;
    handleAllExperts(selectedPage, limit, tagname);
    // handleAllCustomers(selectedPage, limit, searchName, accountStatus);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Verified":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "Rejected":
        return "bg-rose-50 text-rose-700 border-rose-200";
      default:
        return "bg-amber-50 text-amber-700 border-amber-200";
    }
  };

  const tableHeading = [
    "Expert Name",
    "Rank",
    "ConsultationType",
    "Expertise",
    "Status",
    "Rating",
    "Actions",
  ];
  console.log("consultationType", allExpertsData?.data);
  const getConsultationStyle = (type) => {
    switch (type?.toLowerCase()) {
      case "charity":
        return "bg-purple-100 text-purple-600";
      case "free":
        return "bg-green-100 text-green-600";
      case "paid":
        return "bg-blue-100 text-blue-600";
      default:
        return "bg-gray-100 text-gray-500";
    }
  };

  const handleExpertClick = async (expertId) => {
    try {
      setExpertViewLoading(expertId);
      setLoading(false);
      await handleAllExpertview(expertId);
    } catch (error) {
      console.log("error", error);
    } finally {
      setExpertViewLoading(null);
    }
  };
  console.log("score", score);

  return (
    <div className="space-y-6">
      <div className="text-right">
        <button
          onClick={() => navigator("/experts/add")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow-md transition duration-300"
        >
          + Create Expert
        </button>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Experts Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            View and manage expert registrations and KYC.
          </p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              onChange={(e) => {
                let val = e.target.value;
                setTagName(val);
                handleAllExperts(page, limit, val || undefined);
              }}
              type="text"
              value={tagname}
              name="tagname
              "
              placeholder="Search experts Name and Phone Number..."
              className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 w-full sm:w-64"
            />
          </div>
          <button className="p-2 border border-slate-200 rounded-lg bg-white text-slate-600 hover:bg-slate-50">
            <Filter size={20} />
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                {tableHeading.map((val) => (
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider"
                  >
                    {val}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {loading ? (
                <tr>
                  <td colSpan={8} className="py-5">
                    <ModernDotsLoader />
                  </td>
                </tr>
              ) : expertsError ? (
                <span>{expertsError}</span>
              ) : (
                allExpertsData?.data?.map((expert) => (
                  <tr
                    key={expert.id}
                    className="hover:bg-slate-50 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div
                          onClick={async () => {
                            handleAllExpertview(expert._id);
                            navigator(`/experts/view/${expert._id}`);
                          }}
                          className="h-10 w-10
                         flex-shrink-0 rounded-full bg-indigo-100 cursor-pointer flex items-center justify-center text-indigo-600 font-bold"
                        >
                          {expert?.name?.charAt(0)}
                        </div>

                        <div className="ml-4">
                          <div className="text-sm font-medium text-slate-900">
                            {expert?.name}
                          </div>
                          <div className="text-sm text-slate-500">
                            {expert?.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {expert?.rank || 0}
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2  py-1 rounded text-xs font-medium ${getConsultationStyle(expert?.expertProfileId?.consultationType)}`}
                      >
                        {" "}
                        {expert?.expertProfileId?.consultationType ||
                          "Not Mentioned"}
                      </span>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center rounded-md bg-indigo-50 px-2 py-1 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-700/10">
                        {expert?.expertProfileId?.experience[0]?.designation}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium border ${getStatusColor(expert.status)}`}
                      >
                        {expert?.expertProfileId?.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {expert?.rating?.avgRating || 0}
                    </td>
                    <td
                      className="px-6 py-4 whitespace-nowrap  text-sm font-medium  gap-1
                    center"
                    >
                      <button
                        onClick={() => {
                          navigator(`/chat/${expert?.name}/${expert?._id}`);
                        }}
                        className="text-indigo-600 hover:text-indigo-900 bg-indigo-50 m-2 hover:bg-indigo-100 p-2 rounded-lg transition-colors"
                      >
                        <MessageSquareShare size={18} />
                      </button>
                      <button
                        onClick={async () => {
                          await handleExpertClick(expert._id);
                          navigator(`/experts/view/${expert._id}`);
                        }}
                        className="text-indigo-600 hover:text-indigo-900 bg-indigo-50 m-2 hover:bg-indigo-100 p-2 rounded-lg transition-colors"
                      >
                        {expertviewLoading === expert._id ? (
                          <SimpleSpinner />
                        ) : (
                          <CircleUser size={18} />
                        )}
                      </button>
                      <button
                        onClick={async () => {
                          await handleAllExpertsBooking(
                            expert._id,
                            page,
                            limit,
                            searchBookinid,
                          );
                          navigator(`/experts/bookings/${expert._id}`);
                        }}
                        className="text-indigo-600 hover:text-indigo-900 bg-indigo-50 m-2 hover:bg-indigo-100 p-2 rounded-lg transition-colors"
                      >
                        {expertBookingLoading === expert._id ? (
                          <SimpleSpinner />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>

                      <button
                        onClick={() =>
                          navigator(`/experts/update/${expert._id}`)
                        }
                        className="text-indigo-600 hover:text-indigo-900 bg-indigo-50 m-2 hover:bg-indigo-100 p-2 rounded-lg transition-colors"
                      >
                        <UserPen size={18} />
                      </button>
                      {/* <button
                        onClick={async () => {
                          await handleAllExpertview(expert._id);
                          handleOpenModal(expert);
                          handleAllExpertById(expert);
                        }}
                        className="text-indigo-600 hover:text-indigo-900 bg-indigo-50 hover:bg-indigo-100 p-2 rounded-lg transition-colors"
                      >
                        <Ban size={18} />
                      </button> */}
                      <button
                        onClick={ () => {
                          // await handleAllExpertview(expert._id);
                          // const scoreData =
                          //   await handlegetExpertProfileCompletion(expert._id);

                          // const percentage = Number(
                          //   scoreData?.percentage?.replace("%", ""),
                          // );
                          // // check profile completion
                          // if (percentage < 100) {
                          //   const confirmOpen = window.confirm(
                          //     `This profile is not completed 100%. Do you still want to continue? ${score?.percentage}`,
                          //   );

                          //   if (!confirmOpen) return;
                          // }
                          // open modal only if confirmed
                          handleOpenModal(expert);
                          handleAllExpertById(expert);
                        }}
                        className="text-indigo-600 hover:text-indigo-900 bg-indigo-50 hover:bg-indigo-100 p-2 rounded-lg transition-colors"
                      >
                        <Ban size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      <ReactPaginate
        previousLabel={"←"}
        nextLabel={"→"}
        breakLabel={"..."}
        pageCount={allExpertsData?.totalPages || 1}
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

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title="Expert Verification"
      >
        {selectedExpert && (
          <AdharPopUp
            handleCloseModal={handleCloseModal}
            selectedExpert={selectedExpert}
            updateStatus={updateStatus}
          />
        )}
      </Modal>
    </div>
  );
};

export default Experts;
