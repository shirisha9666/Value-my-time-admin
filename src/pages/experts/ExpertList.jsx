import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    User, Search, Filter, Download, Eye, CheckCircle, XCircle,
    Clock, UserCheck, Ban, AlertCircle, ChevronLeft, ChevronRight
} from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';
import toast from 'react-hot-toast';

const ExpertList = () => {
    const [experts, setExperts] = useState([]);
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



    useEffect(() => {
        fetchExperts();
    }, [filters, pagination.currentPage]);


    const fetchExperts = async () => {
        setLoading(true);
        try {
            const params = {
                page: pagination.currentPage,
                limit: 20,
                ...(filters.status && { status: filters.status }),
                ...(filters.kycStatus && { kycStatus: filters.kycStatus }),
                ...(filters.search && { search: filters.search })
            };

            const response = await axiosInstance.get('/admin/experts', { params });

            if (response.data?.success) {
                setExperts(response.data.data);
                setPagination({
                    currentPage: response.data.currentPage || 1,
                    totalPages: response.data.totalPages || 1,
                    total: response.data.count || 0
                });
            }
        } catch (error) {
            console.error(error);
            toast.error('Failed to fetch experts from API.');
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

    const handleUpdateStatus = async (id, status) => {
        if (!window.confirm(`Are you sure you want to ${status === 'active' ? 'activate' : 'suspend'} this expert?`)) return;
        try {
            await axiosInstance.put(`/admin/experts/${id}/status`, { accountStatus: status });
            toast.success(`Expert ${status === 'active' ? 'activated' : 'suspended'} successfully`);
            fetchExperts();
        } catch (error) {
            console.error(error);
            toast.error('Failed to update expert status');
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Experts</h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Manage expert profiles, KYC, and approvals
                    </p>
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors text-sm font-medium">
                        <Download size={18} />
                        Export CSV
                    </button>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search by name, email, or profession..."
                        value={filters.search}
                        onChange={(e) => handleFilterChange('search', e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                    />
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                        <Filter size={18} className="text-slate-500" />
                        <select
                            value={filters.status}
                            onChange={(e) => handleFilterChange('status', e.target.value)}
                            className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                            <option value="">All Status</option>
                            <option value="draft">Draft</option>
                            <option value="pending_approval">Pending Approval</option>
                            <option value="active">Active</option>
                            <option value="suspended">Suspended</option>
                            <option value="deactivated">Deactivated</option>
                        </select>
                    </div>
                    <div className="flex items-center gap-2">
                        <select
                            value={filters.kycStatus}
                            onChange={(e) => handleFilterChange('kycStatus', e.target.value)}
                            className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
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
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-slate-50 border-b border-slate-200">
                            <tr>
                                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                    Expert
                                </th>
                                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                    Contact
                                </th>
                                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                    Expertise
                                </th>
                                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                    Verified
                                </th>
                                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                    Status
                                </th>
                                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                    KYC
                                </th>
                                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                    Registered
                                </th>
                                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                            {loading ? (
                                Array(5).fill(0).map((_, i) => (
                                    <tr key={i} className="animate-pulse">
                                        <td colSpan="8" className="px-6 py-4 bg-slate-50/50"></td>
                                    </tr>
                                ))
                            ) : experts.length === 0 ? (
                                <tr>
                                    <td colSpan="8" className="px-6 py-12 text-center text-slate-500">
                                        <div className="flex flex-col items-center justify-center">
                                            <User size={48} className="mb-4 text-slate-300" />
                                            <p className="text-lg font-medium">No experts found</p>
                                            <p className="text-sm">Try adjusting your filters</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                experts.map((expert) => (
                                    <tr key={expert._id} className="hover:bg-slate-50 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center">
                                                <div className="h-10 w-10 flex-shrink-0">
                                                    {expert.profilePhoto ? (
                                                        <img
                                                            className="h-10 w-10 rounded-full object-cover"
                                                            src={expert.profilePhoto}
                                                            alt=""
                                                        />
                                                    ) : (
                                                        <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold border border-slate-200">
                                                            {expert.userId?.name?.charAt(0).toUpperCase() || 'E'}
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm font-medium text-slate-900">
                                                        {expert.name || 'N/A'}
                                                    </div>
                                                    <div className="text-sm text-slate-500">
                                                        {expert.city && `${expert.city}, ${expert.state}`}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm text-slate-600 flex flex-col gap-1">
                                                <span className="flex items-center gap-1.5">{expert.userId?.email}</span>
                                                <span className="flex items-center gap-1.5">{expert.userId?.mobile}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm text-slate-900 font-medium">
                                                {expert.primaryProfession || 'Not set'}
                                            </div>
                                            {expert.categories?.length > 0 && (
                                                <div className="text-xs text-slate-500 mt-1">
                                                    {expert.categories.slice(0, 2).join(', ')}
                                                    {expert.categories.length > 2 && ` +${expert.categories.length - 2}`}
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {expert.isVerifiedBadge ? (
                                                <span className="inline-flex items-center gap-1 text-blue-600 font-medium text-xs">
                                                    <CheckCircle size={14} /> Yes
                                                </span>
                                            ) : (
                                                <span className="text-slate-400 text-xs font-medium">No</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {getStatusBadge(expert.accountStatus)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {getKYCBadge(expert.kyc?.kycStatus)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                                            {new Date(expert.createdAt).toLocaleDateString('en-IN', {
                                                day: '2-digit',
                                                month: 'short',
                                                year: 'numeric'
                                            })}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">

                                            
                                            <div className="flex items-center justify-end gap-2">
                                                <Link
                                                    to={`/experts/${expert._id}`}
                                                    className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                                                    title="View Details"
                                                >
                                                    <Eye size={18} />
                                                </Link>

                                             
                                                {expert.accountStatus === 'suspended' ? (
                                                    <button
                                                        onClick={() => handleUpdateStatus(expert._id, 'active')}
                                                        className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all"
                                                        title="Activate Expert"
                                                    >
                                                        <CheckCircle size={18} />
                                                    </button>
                                                ) : (
                                                    <button
                                                        onClick={() => handleUpdateStatus(expert._id, 'suspended')}
                                                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                                                        title="Suspend Expert"
                                                    >
                                                        <Ban size={18} />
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
                <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
                    <span className="text-sm text-slate-500">
                        Showing {((pagination.currentPage - 1) * 20) + 1} to{' '}
                        {Math.min(pagination.currentPage * 20, pagination.total)} of{' '}
                        {pagination.total} results
                    </span>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setPagination(prev => ({ ...prev, currentPage: prev.currentPage - 1 }))}
                            disabled={pagination.currentPage === 1}
                            className="p-2 border border-slate-300 rounded-lg hover:bg-white disabled:opacity-50 disabled:hover:bg-transparent transition-all"
                        >
                            <ChevronLeft size={18} />
                        </button>
                        <button
                            onClick={() => setPagination(prev => ({ ...prev, currentPage: prev.currentPage + 1 }))}
                            disabled={pagination.currentPage >= pagination.totalPages}
                            className="p-2 border border-slate-300 rounded-lg hover:bg-white disabled:opacity-50 disabled:hover:bg-transparent transition-all"
                        >
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ExpertList;
