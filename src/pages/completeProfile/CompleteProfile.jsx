import React, { useContext, useEffect, useState } from "react";
import { CompletedContext } from "./CompleteContext";
import { ModernDotsLoader, SimpleSpinner } from "../Loading";
import ReactPaginate from "react-paginate";
import toast from "react-hot-toast";

const mockRequests = [
  {
    id: 1,
    name: "Eleanor Pena",
    email: "eleanor.pena@example.com",
    profession: "Jewelry Designer",
    completion: 100,
    requestDate: "Oct 24, 2026",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026024d",
  },
  {
    id: 2,
    name: "Wade Warren",
    email: "wade.warren@example.com",
    profession: "Gemologist",
    completion: 100,
    requestDate: "Oct 23, 2026",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
  },
  {
    id: 3,
    name: "Brooklyn Simmons",
    email: "brooklyn.simmons@example.com",
    profession: "Appraiser",
    completion: 100,
    requestDate: "Oct 22, 2026",
    avatar: "https://i.pravatar.cc/150?u=a04258114e29026702d",
  },
];

const CompleteProfile = () => {
  const {
    loading,
    handleAllPublickRequest,
    PublickRequests,
    handleApprovedRequest,
    status,
    page,
    limit,
    setPage,
    kycId,
    publickLoadingId,
    handleAllKycdetails,
  } = useContext(CompletedContext);
  const [requests, setRequests] = useState(mockRequests);

  const handleApprove = (id) => {
    // Handle approval logic here (e.g., API call)
    setRequests(requests.filter((req) => req.id !== id));
  };

  const handleReject = (id) => {
    // Handle rejection logic here (e.g., API call)
    setRequests(requests.filter((req) => req.id !== id));
  };
  useEffect(() => {
    handleAllPublickRequest(page, limit);
  }, []);

  const handlePageClick = (data) => {
    const selectedPage = data.selected + 1;

    setPage(selectedPage);

    handleAllPublickRequest(selectedPage, limit);
  };
  console.log("PublickRequests", PublickRequests?.result);
  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Profile Publish Requests
          </h1>
          <p className="text-gray-600 mt-2 text-sm sm:text-base">
            Manage users who have completed 100% of their profile and requested
            to make it public.
          </p>
        </div>

        {/* Table Container */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="py-4 px-6 font-semibold text-xs sm:text-sm text-gray-600 uppercase tracking-wider">
                    Expert
                  </th>
                  <th className="py-4 px-6 font-semibold text-xs sm:text-sm text-gray-600 uppercase tracking-wider">
                    Profession
                  </th>
                  <th className="py-4 px-6 font-semibold text-xs sm:text-sm text-gray-600 uppercase tracking-wider">
                    Completion
                  </th>
                  <th className="py-4 px-6 font-semibold text-xs sm:text-sm text-gray-600 uppercase tracking-wider">
                    Request Date
                  </th>
                  <th className="py-4 px-6 font-semibold text-xs sm:text-sm text-gray-600 uppercase tracking-wider text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {loading ? (
                  <tr>
                    <td colSpan={6} className="py-5">
                      {" "}
                      <ModernDotsLoader />
                    </td>
                  </tr>
                ) : !PublickRequests?.result ||
                  PublickRequests?.result?.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="py-12 text-center text-gray-500">
                      <div className="flex flex-col items-center justify-center">
                        <svg
                          className="w-12 h-12 text-gray-300 mb-3"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                          ></path>
                        </svg>
                        <p className="text-base font-medium text-gray-900">
                          No PublicRequest requests
                        </p>
                        <p className="text-sm">
                          There are no profile publish requests at the moment.
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  PublickRequests?.result?.map((request) => (
                    <tr
                      key={request.id}
                      className="hover:bg-gray-50 transition-colors duration-200"
                    >
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-4">
                          <img
                            src={request?.profilePicture?.url}
                            alt={request.name}
                            className="w-10 h-10 rounded-full object-cover border border-gray-200 shadow-sm"
                          />
                          <div>
                            <div className="font-medium text-gray-900">
                              {request?.name}
                            </div>
                            <div className="text-sm text-gray-500">
                              {request?.phoneNumber}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-gray-700 text-sm">
                        {request?.expertProfileId?.experience[0]?.designation}
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-full bg-gray-200 rounded-full h-2 max-w-[80px]">
                            <div
                              className="bg-green-500 h-2 rounded-full"
                              style={{
                                width: `${request?.completionPercentage}%`,
                              }}
                            ></div>
                          </div>
                          <span className="text-sm font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-md">
                            {request?.completionPercentage}%
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-gray-600 text-sm">
                        {request?.expertProfileId?.updatedAt}
                      </td>
                      <td className="py-4 px-6 text-right">
                        <div className="flex items-center justify-end gap-2 sm:gap-3">
                          <button
                            onClick={() =>
                              handleApprovedRequest(
                                request?.expertProfileId._id,
                                "rejacted",
                              )
                            }
                            className="px-3 py-1.5 sm:px-4 sm:py-2 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors duration-200 focus:ring-2 focus:ring-offset-2 focus:ring-red-500 outline-none"
                          >
                            {status === "rejacted" &&
                            publickLoadingId ===
                              request?.expertProfileId._id ? (
                              <SimpleSpinner />
                            ) : (
                              "Rejacted"
                            )}
                          </button>
                          <button
                            onClick={async () => {
                              const response = await handleAllKycdetails(
                                request?.expertKYCId?._id,
                              );
                             

                              // STOP IF USER CANCELLED
                              if (response.windomeMessage === false) {
                                toast.error(response.message || "hellow word");
                                return;
                              } else {
                                handleApprovedRequest(
                                  request?.expertProfileId._id,
                                  "Approve",
                                );
                              }
                            }}
                            className="px-3 py-1.5 sm:px-4 sm:py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors duration-200 shadow-sm focus:ring-2 focus:ring-offset-2 focus:ring-green-500 outline-none flex items-center gap-1.5"
                          >
                            <svg
                              className="w-4 h-4 hidden sm:block"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M5 13l4 4L19 7"
                              ></path>
                            </svg>
                            {status === "Approve" &&
                            publickLoadingId ===
                              request?.expertProfileId._id ? (
                              <SimpleSpinner />
                            ) : (
                              "Approve"
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div>
            {PublickRequests?.result?.length > 5 ? (
              <ReactPaginate
                previousLabel={"←"}
                nextLabel={"→"}
                breakLabel={"..."}
                pageCount={PublickRequests?.totalPages || 1}
                marginPagesDisplayed={1}
                pageRangeDisplayed={3}
                onPageChange={handlePageClick}
                forcePage={(PublickRequests?.currentPage || 1) - 1}
                containerClassName="flex gap-2 justify-center mt-4"
                pageClassName="border rounded-md overflow-hidden"
                pageLinkClassName="px-3 py-1 block text-gray-700"
                activeClassName="bg-blue-600"
                activeLinkClassName="text-white"
                previousClassName="border rounded-md overflow-hidden"
                previousLinkClassName="px-3 py-1 block"
                nextClassName="border rounded-md overflow-hidden"
                nextLinkClassName="px-3 py-1 block"
                disabledClassName="opacity-40 cursor-not-allowed"
              />
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompleteProfile;
