import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ExpertWallet = () => {
  // Mock data for expert wallet withdrawal requests
  const [requests, setRequests] = useState([
    {
      id: "REQ-9012",
      expertName: "Dr. Sarah Smith",
      email: "sarah.smith@example.com",
      amount: "$500.00",
      date: "Oct 24, 2023",
      status: "Pending",
      bankDetails: "Chase Bank ending in 1234"
    },
    {
      id: "REQ-9011",
      expertName: "Mark Johnson",
      email: "mark.j@example.com",
      amount: "$1,200.00",
      date: "Oct 23, 2023",
      status: "Approved",
      bankDetails: "Bank of America ending in 5678"
    },
    {
      id: "REQ-9010",
      expertName: "Emily Chen",
      email: "emily.chen@example.com",
      amount: "$300.00",
      date: "Oct 21, 2023",
      status: "Rejected",
      bankDetails: "Wells Fargo ending in 9012"
    },
    {
      id: "REQ-9009",
      expertName: "Dr. Sarah Smith",
      email: "sarah.smith@example.com",
      amount: "$850.00",
      date: "Oct 15, 2023",
      status: "Approved",
      bankDetails: "Chase Bank ending in 1234"
    }
  ]);

  const handleAction = (id, newStatus) => {
    setRequests(requests.map(req => 
      req.id === id ? { ...req, status: newStatus } : req
    ));
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'Approved':
        return <span className="px-3 py-1 text-xs font-medium bg-emerald-100 text-emerald-700 rounded-full border border-emerald-200">Approved</span>;
      case 'Rejected':
        return <span className="px-3 py-1 text-xs font-medium bg-rose-100 text-rose-700 rounded-full border border-rose-200">Rejected</span>;
      default:
        return <span className="px-3 py-1 text-xs font-medium bg-amber-100 text-amber-700 rounded-full border border-amber-200">Pending</span>;
    }
  };
  const navigator=useNavigate()

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Expert Wallet Requests</h1>
            <p className="text-sm text-gray-500 mt-1">Review and manage withdrawal requests from experts.</p>
          </div>
          
          <div className="flex items-center gap-3">
             <div className="bg-white p-1 rounded-lg border border-gray-200 flex shadow-sm inline-flex">
                <button className="px-4 py-1.5 text-sm font-medium rounded-md bg-indigo-50 text-indigo-600">All</button>
                <button className="px-4 py-1.5 text-sm font-medium rounded-md text-gray-600 hover:bg-gray-50">Pending</button>
             </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Total Pending</p>
              <h3 className="text-2xl font-bold text-gray-900 mt-1">$500.00</h3>
            </div>
            <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center text-amber-600">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Total Approved</p>
              <h3 className="text-2xl font-bold text-gray-900 mt-1">$2,050.00</h3>
            </div>
            <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Total Rejected</p>
              <h3 className="text-2xl font-bold text-gray-900 mt-1">$300.00</h3>
            </div>
            <div className="w-12 h-12 bg-rose-50 rounded-full flex items-center justify-center text-rose-600">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
          </div>
        </div>

        {/* Requests Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/80 border-b border-gray-100">
                  <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">Expert Info</th>
                  <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">Req ID / Date</th>
                  <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">Bank Details</th>
                  <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">Amount</th>
                  <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {requests.map((request) => (
                  <tr key={request.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="py-4 px-6  cursor-pointer">
                      <div className="flex   items-center gap-3" onClick={()=>navigator(`/experts/bookings/id`)}>
                        <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-sm">
                          {request.expertName.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-900">{request.expertName}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{request.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <p className="text-sm font-medium text-gray-900">{request.id}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{request.date}</p>
                    </td>
                    <td className="py-4 px-6">
                      <p className="text-sm text-gray-600 max-w-[200px] truncate">{request.bankDetails}</p>
                    </td>
                    <td className="py-4 px-6">
                      <p className="text-sm font-bold text-gray-900">{request.amount}</p>
                    </td>
                    <td className="py-4 px-6">
                      {getStatusBadge(request.status)}
                    </td>
                    <td className="py-4 px-6 text-right">
                      {request.status === 'Pending' ? (
                        <div className="flex items-center justify-end gap-2">
                          <button 
                            onClick={() => handleAction(request.id, 'Approved')}
                            className="p-1.5 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 rounded-lg transition-colors tooltip-trigger"
                            title="Approve Request"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                          </button>
                          <button 
                            onClick={() => handleAction(request.id, 'Rejected')}
                            className="p-1.5 bg-rose-50 text-rose-600 hover:bg-rose-100 rounded-lg transition-colors tooltip-trigger"
                            title="Reject Request"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                          </button>
                        </div>
                      ) : (
                        <span className="text-sm text-gray-400 font-medium">Processed</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {requests.length === 0 && (
              <div className="py-12 text-center text-gray-500">
                <p>No withdrawal requests found.</p>
              </div>
            )}
          </div>
          
          {/* Pagination/Footer border */}
          <div className="border-t border-gray-100 p-4 bg-gray-50/50 flex justify-between items-center text-sm text-gray-600">
            <span>Showing {requests.length} results</span>
            <div className="flex gap-1">
               <button className="px-3 py-1 border border-gray-200 bg-white rounded-md hover:bg-gray-50 disabled:opacity-50">Prev</button>
               <button className="px-3 py-1 border border-gray-200 bg-white rounded-md hover:bg-gray-50 disabled:opacity-50">Next</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ExpertWallet;
