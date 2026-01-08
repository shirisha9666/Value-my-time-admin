import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    User, Mail, Phone, MapPin, Briefcase, Calendar, DollarSign,
    FileText, CheckCircle, XCircle, Clock, Shield, Ban, Edit,
    ArrowLeft, Download, Eye, CreditCard, AlertCircle
} from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';
import toast from 'react-hot-toast';

const ExpertDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [expert, setExpert] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('overview');
    const [actionLoading, setActionLoading] = useState(false);

    useEffect(() => {
        fetchExpertDetails();
    }, [id]);


    const fetchExpertDetails = async () => {
        try {
            setLoading(true);
            const response = await axiosInstance.get(`/admin/experts/${id}`);
            if (response.data?.data) {
                setExpert(response.data.data);
            } else {
                throw new Error('No Data');
            }
        } catch (error) {
            console.error("API failed or expert not found", error);
            toast.error('Failed to load expert details');
            navigate('/experts'); // Redirect back to list on error
        } finally {
            setLoading(false);
        }
    };

    const handleKYCAction = async (status, rejectionReason = '') => {
        try {
            setActionLoading(true);
            await axiosInstance.put(`/admin/experts/${id}/kyc`, {
                status,
                rejectionReason
            });
            toast.success(`KYC ${status === 'verified' ? 'approved' : 'rejected'} successfully`);
            fetchExpertDetails();
        } catch (error) {
            toast.error('Failed to update KYC status');
            console.error(error);
        } finally {
            setActionLoading(false);
        }
    };

    const handleStatusChange = async (accountStatus, suspensionReason = '') => {
        try {
            setActionLoading(true);
            await axiosInstance.put(`/admin/experts/${id}/status`, {
                accountStatus,
                suspensionReason
            });
            toast.success(`Expert status updated to ${accountStatus}`);
            fetchExpertDetails();
        } catch (error) {
            toast.error('Failed to update expert status');
            console.error(error);
        } finally {
            setActionLoading(false);
        }
    };

    const getStatusBadge = (status) => {
        const badges = {
            draft: { color: 'bg-gray-100 text-gray-700', label: 'Draft' },
            pending_approval: { color: 'bg-yellow-100 text-yellow-700', label: 'Pending Approval' },
            active: { color: 'bg-green-100 text-green-700', label: 'Active' },
            suspended: { color: 'bg-red-100 text-red-700', label: 'Suspended' },
            deactivated: { color: 'bg-gray-100 text-gray-500', label: 'Deactivated' }
        };
        const badge = badges[status] || badges.draft;
        return <span className={`px-3 py-1 rounded-full text-sm font-medium ${badge.color}`}>{badge.label}</span>;
    };

    const getKYCBadge = (kycStatus) => {
        const badges = {
            pending: { color: 'bg-gray-100 text-gray-600', label: 'Pending' },
            submitted: { color: 'bg-blue-100 text-blue-700', label: 'Submitted' },
            under_review: { color: 'bg-purple-100 text-purple-700', label: 'Under Review' },
            verified: { color: 'bg-green-100 text-green-700', label: 'Verified' },
            rejected: { color: 'bg-red-100 text-red-700', label: 'Rejected' }
        };
        const badge = badges[kycStatus] || badges.pending;
        return <span className={`px-3 py-1 rounded-full text-sm font-medium ${badge.color}`}>{badge.label}</span>;
    };

    if (loading) {
        return (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
                <div className="flex items-center gap-4 animate-pulse">
                    <div className="h-10 w-10 bg-slate-200 rounded-lg"></div>
                    <div className="h-8 w-48 bg-slate-200 rounded"></div>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 animate-pulse">
                    <div className="flex flex-col md:flex-row gap-8">
                        <div className="h-32 w-32 bg-slate-200 rounded-full shrink-0"></div>
                        <div className="space-y-4 flex-1">
                            <div className="h-8 w-1/3 bg-slate-200 rounded"></div>
                            <div className="h-4 w-1/2 bg-slate-200 rounded"></div>
                            <div className="h-4 w-2/3 bg-slate-200 rounded"></div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (!expert) {
        return (
            <div className="text-center py-12">
                <p className="text-slate-500">Expert not found</p>
                <button onClick={() => navigate('/experts')} className="mt-4 text-indigo-600 hover:text-indigo-700">
                    ← Back to Experts
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => navigate('/experts')}
                        className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                    >
                        <ArrowLeft size={20} />
                    </button>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">Expert Details</h1>
                        <p className="mt-1 text-sm text-slate-500">
                            Registered on {new Date(expert.createdAt).toLocaleDateString('en-IN')}
                        </p>
                    </div>
                </div>
                <div className="flex gap-2">
                    {getStatusBadge(expert.accountStatus)}
                    {getKYCBadge(expert.kyc?.kycStatus)}
                </div>
            </div>

            {/* Profile Header Card */}
            <div className="bg-white rounded-xl shadow-sm ring-1 ring-slate-200 p-6">
                <div className="flex items-start gap-6">
                    <div className="h-24 w-24 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-3xl font-bold flex-shrink-0">
                        {expert.userId?.name?.charAt(0).toUpperCase() || 'C'}
                    </div>
                    <div className="flex-1">
                        <div className="flex items-start justify-between">
                            <div>
                                <h2 className="text-2xl font-bold text-slate-900">{expert.userId?.name}</h2>
                                <p className="text-lg text-indigo-600 mt-1">{expert.primaryProfession}</p>
                            </div>
                            {expert.isVerifiedBadge && (
                                <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg">
                                    <CheckCircle size={18} />
                                    <span className="text-sm font-medium">Verified</span>
                                </div>
                            )}
                        </div>
                        <div className="grid grid-cols-3 gap-4 mt-4">
                            <div className="flex items-center gap-2 text-sm text-slate-600">
                                <Mail size={16} className="text-slate-400" />
                                {expert.userId?.email}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-slate-600">
                                <Phone size={16} className="text-slate-400" />
                                {expert.userId?.mobile}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-slate-600">
                                <MapPin size={16} className="text-slate-400" />
                                {expert.userId?.city}, {expert.userId?.state}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="border-b border-slate-200">
                <nav className="flex gap-8">
                    {['overview', 'kyc', 'services', 'earnings', 'actions'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`pb-4 px-2 text-sm font-medium border-b-2 transition-colors ${activeTab === tab
                                ? 'border-indigo-600 text-indigo-600'
                                : 'border-transparent text-slate-500 hover:text-slate-700'
                                }`}
                        >
                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </button>
                    ))}
                </nav>
            </div>

            {/* Tab Content */}
            <div className="bg-white rounded-xl shadow-sm ring-1 ring-slate-200 p-6">
                {activeTab === 'overview' && (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-semibold text-slate-900 mb-4">Professional Information</h3>
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="text-sm font-medium text-slate-500">Primary Profession</label>
                                    <p className="mt-1 text-slate-900">{expert.primaryProfession}</p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-slate-500">Years of Experience</label>
                                    <p className="mt-1 text-slate-900">{expert.yearsOfExperience} years</p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-slate-500">Categories</label>
                                    <div className="mt-1 flex flex-wrap gap-2">
                                        {expert.categories?.map((cat, idx) => (
                                            <span key={idx} className="px-2.5 py-0.5 bg-indigo-50 text-indigo-700 rounded-full text-sm">
                                                {cat}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-slate-500">Languages</label>
                                    <p className="mt-1 text-slate-900">{expert.languages?.join(', ')}</p>
                                </div>
                            </div>
                        </div>
                        <div>
                            <label className="text-sm font-medium text-slate-500">Bio</label>
                            <p className="mt-2 text-slate-700">{expert.bio || 'No bio provided'}</p>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-slate-900 mb-4">Performance Metrics</h3>
                            <div className="grid grid-cols-4 gap-4">
                                <div className="p-4 bg-slate-50 rounded-lg">
                                    <p className="text-sm text-slate-500">Total Sessions</p>
                                    <p className="text-2xl font-bold text-slate-900 mt-1">{expert.metrics?.totalSessions || 0}</p>
                                </div>
                                <div className="p-4 bg-green-50 rounded-lg">
                                    <p className="text-sm text-green-600">Completed</p>
                                    <p className="text-2xl font-bold text-green-900 mt-1">{expert.metrics?.completedSessions || 0}</p>
                                </div>
                                <div className="p-4 bg-yellow-50 rounded-lg">
                                    <p className="text-sm text-yellow-600">Cancelled</p>
                                    <p className="text-2xl font-bold text-yellow-900 mt-1">{expert.metrics?.cancelledSessions || 0}</p>
                                </div>
                                <div className="p-4 bg-indigo-50 rounded-lg">
                                    <p className="text-sm text-indigo-600">Rating</p>
                                    <p className="text-2xl font-bold text-indigo-900 mt-1">{expert.metrics?.averageRating?.toFixed(1) || '0.0'} ⭐</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'kyc' && (
                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-slate-900">KYC Documents</h3>
                            {expert.kyc?.kycStatus === 'submitted' && (
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => handleKYCAction('verified')}
                                        disabled={actionLoading}
                                        className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors disabled:opacity-50"
                                    >
                                        Approve KYC
                                    </button>
                                    <button
                                        onClick={() => {
                                            const reason = prompt('Rejection reason:');
                                            if (reason) handleKYCAction('rejected', reason);
                                        }}
                                        disabled={actionLoading}
                                        className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors disabled:opacity-50"
                                    >
                                        Reject KYC
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Aadhaar */}
                        <div className="border border-slate-200 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-3">
                                <h4 className="font-semibold text-slate-900">Aadhaar Card</h4>
                                {expert.kyc?.aadhaar?.verified && (
                                    <CheckCircle className="text-green-600" size={20} />
                                )}
                            </div>
                            <p className="text-sm text-slate-600 mb-2">Number: XXXX-XXXX-{consultant.kyc?.aadhaar?.number?.slice(-4)}</p>
                            {consultant.kyc?.aadhaar?.documentUrl && (
                                <a
                                    href={consultant.kyc.aadhaar.documentUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 text-sm"
                                >
                                    <Eye size={16} />
                                    View Document
                                </a>
                            )}
                        </div>

                        {/* PAN */}
                        <div className="border border-slate-200 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-3">
                                <h4 className="font-semibold text-slate-900">PAN Card</h4>
                                {expert.kyc?.pan?.verified && (
                                    <CheckCircle className="text-green-600" size={20} />
                                )}
                            </div>
                            <p className="text-sm text-slate-600 mb-2">Number: {expert.kyc?.pan?.number?.slice(0, 2)}XXXXX{expert.kyc?.pan?.number?.slice(-2)}</p>
                            {expert.kyc?.pan?.documentUrl && (
                                <a
                                    href={expert.kyc.pan.documentUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 text-sm"
                                >
                                    <Eye size={16} />
                                    View Document
                                </a>
                            )}
                        </div>

                        {/* Bank Account */}
                        <div className="border border-slate-200 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-3">
                                <h4 className="font-semibold text-slate-900">Bank Account</h4>
                                {expert.kyc?.bankAccount?.verified && (
                                    <CheckCircle className="text-green-600" size={20} />
                                )}
                            </div>
                            <div className="space-y-1 text-sm">
                                <p className="text-slate-600">Holder: {expert.kyc?.bankAccount?.holderName}</p>
                                <p className="text-slate-600">Account: XXXXXX{expert.kyc?.bankAccount?.accountNumber?.slice(-4)}</p>
                                <p className="text-slate-600">IFSC: {expert.kyc?.bankAccount?.ifsc}</p>
                            </div>
                        </div>

                        {expert.kyc?.rejectionReason && (
                            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                                <p className="text-sm font-medium text-red-900">Rejection Reason:</p>
                                <p className="text-sm text-red-700 mt-1">{expert.kyc.rejectionReason}</p>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'services' && (
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-slate-900">Service Offerings</h3>
                        {expert.services?.length > 0 ? (
                            expert.services.map((service, idx) => (
                                <div key={idx} className="border border-slate-200 rounded-lg p-4">
                                    <div className="flex items-center justify-between mb-3">
                                        <h4 className="font-semibold text-slate-900 capitalize">{service.type} Consultation</h4>
                                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${service.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                                            }`}>
                                            {service.isActive ? 'Active' : 'Inactive'}
                                        </span>
                                    </div>
                                    <div className="space-y-2">
                                        <p className="text-sm text-slate-600">Available Durations: {service.durations?.join(', ')} minutes</p>
                                        <div className="text-sm">
                                            <p className="font-medium text-slate-700 mb-1">Pricing:</p>
                                            {service.pricing?.map((p, i) => (
                                                <span key={i} className="inline-block mr-3 text-slate-600">
                                                    {p.duration}min - ₹{p.price}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-slate-500 text-center py-8">No services configured</p>
                        )}
                    </div>
                )}

                {activeTab === 'earnings' && (
                    <div className="space-y-6">
                        {expert.kyc?.kycStatus !== 'verified' && (
                            <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg flex items-start gap-3">
                                <AlertCircle className="text-amber-600 mt-1" size={20} />
                                <div>
                                    <h4 className="text-sm font-bold text-amber-900">Payout Dependency Warning</h4>
                                    <p className="text-xs text-amber-700 mt-1">
                                        This expert's KYC is not yet verified. Payouts are blocked until KYC status is 'Verified'.
                                    </p>
                                </div>
                            </div>
                        )}
                        <div className="grid grid-cols-4 gap-4">
                            <div className="p-4 bg-green-50 rounded-lg border border-green-100">
                                <p className="text-sm text-green-600 font-medium">Total Earnings</p>
                                <p className="text-2xl font-bold text-green-900 mt-1">₹{expert.earnings?.totalEarnings || 0}</p>
                            </div>
                            <div className="p-4 bg-indigo-50 rounded-lg border border-indigo-100">
                                <p className="text-sm text-indigo-600 font-medium">Wallet Balance</p>
                                <p className="text-2xl font-bold text-indigo-900 mt-1">₹{expert.earnings?.walletBalance || 0}</p>
                                <div className="mt-2 flex items-center gap-1">
                                    <span className={`h-1.5 w-1.5 rounded-full ${expert.kyc?.kycStatus === 'verified' ? 'bg-green-500' : 'bg-red-500'}`}></span>
                                    <span className="text-[10px] text-slate-500 uppercase font-bold tracking-tight">
                                        {expert.kyc?.kycStatus === 'verified' ? 'Eligible for Payout' : 'Payout Blocked'}
                                    </span>
                                </div>
                            </div>
                            <div className="p-4 bg-purple-50 rounded-lg border border-purple-100">
                                <p className="text-sm text-purple-600 font-medium">Total Withdrawn</p>
                                <p className="text-2xl font-bold text-purple-900 mt-1">₹{expert.earnings?.totalWithdrawn || 0}</p>
                            </div>
                            <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                                <p className="text-sm text-slate-600 font-medium">Commission %</p>
                                <p className="text-2xl font-bold text-slate-900 mt-1">{expert.earnings?.platformCommission}%</p>
                            </div>
                        </div>

                        <div className="mt-8">
                            <h4 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-wider">Payout History (Razorpay References)</h4>
                            <div className="border border-slate-200 rounded-lg divide-y divide-slate-100 bg-slate-50/30 overflow-hidden">
                                <div className="p-12 text-center text-slate-400">
                                    <CreditCard className="mx-auto mb-2 opacity-20" size={32} />
                                    <p className="text-sm italic">No payout history found for this expert.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'actions' && (
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-slate-900 mb-4">Admin Actions</h3>

                        <div className="space-y-3">
                            {expert.accountStatus !== 'active' && (
                                <button
                                    onClick={() => handleStatusChange('active')}
                                    disabled={actionLoading}
                                    className="w-full px-4 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                                >
                                    <CheckCircle size={18} />
                                    Activate Expert
                                </button>
                            )}

                            {expert.accountStatus !== 'suspended' && (
                                <button
                                    onClick={() => {
                                        const reason = prompt('Suspension reason:');
                                        if (reason) handleStatusChange('suspended', reason);
                                    }}
                                    disabled={actionLoading}
                                    className="w-full px-4 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                                >
                                    <Ban size={18} />
                                    Suspend Expert
                                </button>
                            )}

                            {expert.accountStatus !== 'deactivated' && (
                                <button
                                    onClick={() => handleStatusChange('deactivated')}
                                    disabled={actionLoading}
                                    className="w-full px-4 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                                >
                                    <XCircle size={18} />
                                    Deactivate Expert
                                </button>
                            )}
                        </div>

                        {expert.suspensionReason && (
                            <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                                <p className="text-sm font-medium text-red-900">Suspension Reason:</p>
                                <p className="text-sm text-red-700 mt-1">{expert.suspensionReason}</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ExpertDetail;
