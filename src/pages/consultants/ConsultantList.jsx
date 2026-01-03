import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    User, Search, Filter, Download, Eye, CheckCircle, XCircle,
    Clock, UserCheck, Ban, AlertCircle
} from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';
import toast from 'react-hot-toast';

const ConsultantList = () => {
    const [consultants, setConsultants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        status: '',
        kycStatus: '',
        search: ''
    });
    const [pagination, setPagination] = useState({
        currentPage: 1,
        totalPages: 1,
        total: 0
    });

    const [useDummyData, setUseDummyData] = useState(true);

    const matchFilter = (consultant, filterText) => {
        if (!filterText) return true;
        const search = filterText.toLowerCase();
        return (
            consultant.name?.toLowerCase().includes(search) ||
            consultant.userId?.name?.toLowerCase().includes(search) ||
            consultant.userId?.email?.toLowerCase().includes(search) ||
            consultant.primaryProfession?.toLowerCase().includes(search)
        );
    };

    useEffect(() => {
        fetchConsultants();
    }, [filters, pagination.currentPage, useDummyData]);

    const DUMMY_CONSULTANTS = Array.from({ length: 20 }).map((_, i) => ({
        _id: `dummy-${i}`,
        name: `Consultant ${i + 1}`,
        city: "Mumbai",
        state: "MH",
        primaryProfession: "Business Consultant",
        categories: ["Finance", "Strategy", "Growth"],
        profilePhoto: "",
        isVerifiedBadge: i % 2 === 0,
        accountStatus: ["active", "pending_approval", "suspended"][i % 3],
        kyc: {
            kycStatus: ["pending", "submitted", "verified", "rejected"][i % 4]
        },
        createdAt: new Date(Date.now() - i * 86400000),
        userId: {
            email: `consultant${i + 1}@example.com`,
            mobile: `90000000${i + 1}`,
            name: `Consultant ${i + 1}`
        }
    }));

    const fetchConsultants = async () => {
        setLoading(true);
        try {
            if (useDummyData) {
                // Simulate API Delay
                await new Promise(resolve => setTimeout(resolve, 600));

                let filtered = DUMMY_CONSULTANTS;
                if (filters.status) filtered = filtered.filter(c => c.accountStatus === filters.status);
                if (filters.kycStatus) filtered = filtered.filter(c => c.kyc?.kycStatus === filters.kycStatus);
                if (filters.search) filtered = filtered.filter(c => matchFilter(c, filters.search));

                setConsultants(filtered);
                setPagination({
                    currentPage: 1,
                    totalPages: 1,
                    total: filtered.length
                });
            } else {
                const params = {
                    page: pagination.currentPage,
                    limit: 20,
                    ...(filters.status && { status: filters.status }),
                    ...(filters.kycStatus && { kycStatus: filters.kycStatus }),
                    ...(filters.search && { search: filters.search })
                };

                const response = await axiosInstance.get('/admin/consultants', { params });

                if (response.data?.success) {
                    setConsultants(response.data.data);
                    setPagination({
                        currentPage: response.data.pagination?.page || 1,
                        totalPages: response.data.pagination?.pages || 1,
                        total: response.data.count || 0
                    });
                }
            }
        } catch (error) {
            console.error(error);
            if (!useDummyData) {
                toast.error('API failed. Switching to Dummy Data.');
                setUseDummyData(true); // Automatic fallback
            }
        } finally {
            setLoading(false);
        }
    };

    const getStatusBadge = (status) => {
        const badges = {
            draft: { icon: Clock, color: 'bg-gray-100 text-gray-700', label: 'Draft' },
            pending_approval: { icon: AlertCircle, color: 'bg-yellow-100 text-yellow-700', label: 'Pending' },
            active: { icon: CheckCircle, color: 'bg-green-100 text-green-700', label: 'Active' },
            suspended: { icon: Ban, color: 'bg-red-100 text-red-700', label: 'Suspended' },
            deactivated: { icon: XCircle, color: 'bg-gray-100 text-gray-500', label: 'Deactivated' }
        };

        const badge = badges[status] || badges.draft;
        const Icon = badge.icon;

        return (
            <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${badge.color}`}>
                <Icon size={12} />
                {badge.label}
            </span>
        );
    };

    const getKYCBadge = (kycStatus) => {
        const badges = {
            pending: { color: 'bg-gray-100 text-gray-600', label: 'Not Started' },
            submitted: { color: 'bg-blue-100 text-blue-700', label: 'Submitted' },
            under_review: { color: 'bg-purple-100 text-purple-700', label: 'Under Review' },
            verified: { color: 'bg-green-100 text-green-700', label: 'Verified' },
            rejected: { color: 'bg-red-100 text-red-700', label: 'Rejected' }
        };

        const badge = badges[kycStatus] || badges.pending;

        return (
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${badge.color}`}>
                {badge.label}
            </span>
        );
    };

    const handleFilterChange = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value }));
        setPagination(prev => ({ ...prev, currentPage: 1 }));
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Consultants</h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Manage consultant profiles, KYC, and approvals
                    </p>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setUseDummyData(!useDummyData)}
                        className={`px-3 py-2 text-xs font-medium rounded-lg transition-colors border ${useDummyData
                                ? 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100'
                                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                            }`}
                    >
                        {useDummyData ? '🧪 Dummy Data' : '🔌 Live API'}
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors text-sm font-medium">
                        <Download size={18} />
                        Export CSV
                    </button>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-xl shadow-sm ring-1 ring-slate-200 p-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {/* Search */}
                    <div className="md:col-span-2">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search by profession or category..."
                                value={filters.search}
                                onChange={(e) => handleFilterChange('search', e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                            />
                        </div>
                    </div>

                    {/* Status Filter */}
                    <div>
                        <select
                            value={filters.status}
                            onChange={(e) => handleFilterChange('status', e.target.value)}
                            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        >
                            <option value="">All Status</option>
                            <option value="draft">Draft</option>
                            <option value="pending_approval">Pending Approval</option>
                            <option value="active">Active</option>
                            <option value="suspended">Suspended</option>
                            <option value="deactivated">Deactivated</option>
                        </select>
                    </div>

                    {/* KYC Status Filter */}
                    <div>
                        <select
                            value={filters.kycStatus}
                            onChange={(e) => handleFilterChange('kycStatus', e.target.value)}
                            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        >
                            <option value="">All KYC Status</option>
                            <option value="pending">Pending</option>
                            <option value="submitted">Submitted</option>
                            <option value="under_review">Under Review</option>
                            <option value="verified">Verified</option>
                            <option value="rejected">Rejected</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl shadow-sm ring-1 ring-slate-200 overflow-hidden">
                {loading ? (
                    <div className="flex items-center justify-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                    </div>
                ) : consultants.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-64 text-slate-500">
                        <User size={48} className="mb-4 text-slate-300" />
                        <p className="text-lg font-medium">No consultants found</p>
                        <p className="text-sm">Try adjusting your filters</p>
                    </div>
                ) : (
                    <>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-slate-200">
                                <thead className="bg-slate-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                            Consultant
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                            Contact
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                            Profession
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                            Verified
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                            Status
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                            KYC
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                            Registered
                                        </th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-slate-200">
                                    {consultants.map((consultant) => (
                                        <tr key={consultant._id} className="hover:bg-slate-50 transition-colors">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <div className="h-10 w-10 flex-shrink-0">
                                                        {consultant.profilePhoto ? (
                                                            <img
                                                                className="h-10 w-10 rounded-full object-cover"
                                                                src={consultant.profilePhoto}
                                                                alt=""
                                                            />
                                                        ) : (
                                                            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                                                                <span className="text-white font-semibold">
                                                                    {consultant.userId?.name?.charAt(0).toUpperCase() || 'C'}
                                                                </span>
                                                            </div>
                                                        )}
                                                    </div>
                                                    <div className="ml-4">
                                                        <div className="text-sm font-medium text-slate-900">
                                                            {consultant.name || 'N/A'}
                                                        </div>
                                                        <div className="text-sm text-slate-500">
                                                            {consultant.city && `${consultant.city}, ${consultant.state}`}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm text-slate-900">{consultant.userId?.email}</div>
                                                <div className="text-sm text-slate-500">{consultant.userId?.mobile}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="text-sm text-slate-900 font-medium">
                                                    {consultant.primaryProfession || 'Not set'}
                                                </div>
                                                {consultant.categories?.length > 0 && (
                                                    <div className="text-xs text-slate-500 mt-1">
                                                        {consultant.categories.slice(0, 2).join(', ')}
                                                        {consultant.categories.length > 2 && ` +${consultant.categories.length - 2}`}
                                                    </div>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                {consultant.isVerifiedBadge ? (
                                                    <span className="inline-flex items-center gap-1 text-blue-600 font-medium text-xs">
                                                        <CheckCircle size={14} /> Yes
                                                    </span>
                                                ) : (
                                                    <span className="text-slate-400 text-xs font-medium">No</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                {getStatusBadge(consultant.accountStatus)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                {getKYCBadge(consultant.kyc?.kycStatus)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                                {new Date(consultant.createdAt).toLocaleDateString('en-IN', {
                                                    day: '2-digit',
                                                    month: 'short',
                                                    year: 'numeric'
                                                })}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                <Link
                                                    to={`/consultants/${consultant._id}`}
                                                    className="inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-900 transition-colors"
                                                >
                                                    <Eye size={16} />
                                                    View
                                                </Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        <div className="bg-slate-50 px-6 py-4 flex items-center justify-between border-t border-slate-200">
                            <div className="text-sm text-slate-700">
                                Showing <span className="font-medium">{((pagination.currentPage - 1) * 20) + 1}</span> to{' '}
                                <span className="font-medium">
                                    {Math.min(pagination.currentPage * 20, pagination.total)}
                                </span> of{' '}
                                <span className="font-medium">{pagination.total}</span> results
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => setPagination(prev => ({ ...prev, currentPage: prev.currentPage - 1 }))}
                                    disabled={pagination.currentPage === 1}
                                    className="px-3 py-1 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                >
                                    Previous
                                </button>
                                <button
                                    onClick={() => setPagination(prev => ({ ...prev, currentPage: prev.currentPage + 1 }))}
                                    disabled={pagination.currentPage >= pagination.totalPages}
                                    className="px-3 py-1 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                >
                                    Next
                                </button>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default ConsultantList;
