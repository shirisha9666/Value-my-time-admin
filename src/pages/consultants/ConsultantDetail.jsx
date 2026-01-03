import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    User, Mail, Phone, MapPin, Briefcase, Calendar, DollarSign,
    FileText, CheckCircle, XCircle, Clock, Shield, Ban, Edit,
    ArrowLeft, Download, Eye, CreditCard, AlertCircle
} from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';
import toast from 'react-hot-toast';

const ConsultantDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [consultant, setConsultant] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('overview');
    const [actionLoading, setActionLoading] = useState(false);

    useEffect(() => {
        fetchConsultantDetails();
    }, [id]);

    const DUMMY_CONSULTANT = {
        _id: 'dummy-c1',
        name: 'Amit Verma',
        userId: {
            name: 'Amit Verma',
            email: 'amit.verma@example.com',
            mobile: '+91 9898989898',
            city: 'Bangalore',
            state: 'Karnataka'
        },
        primaryProfession: 'Data Scientist',
        yearsOfExperience: 8,
        categories: ['AI', 'Machine Learning', 'Data Analysis'],
        languages: ['English', 'Hindi'],
        bio: 'Senior Data Scientist with industry experience in Fintech.',
        accountStatus: 'active',
        isVerifiedBadge: true,
        kyc: {
            kycStatus: 'verified',
            aadhaar: { verified: true, number: 'XXXX-XXXX-1234' },
            pan: { verified: true, number: 'ABCDE1234F' },
            bankAccount: { verified: true, holderName: 'Amit Verma', accountNumber: 'XXXXXX5678', ifsc: 'HDFC0001234' }
        },
        metrics: {
            totalSessions: 45,
            completedSessions: 42,
            cancelledSessions: 3,
            averageRating: 4.8
        },
        earnings: {
            totalEarnings: 84000,
            walletBalance: 12000,
            totalWithdrawn: 72000,
            platformCommission: 10
        },
        services: [
            { type: 'video', isActive: true, durations: [15, 30, 60], pricing: [{ duration: 15, price: 500 }, { duration: 30, price: 1000 }, { duration: 60, price: 1800 }] }
        ],
        createdAt: new Date(Date.now() - 100 * 24 * 60 * 60 * 1000).toISOString()
    };

    const fetchConsultantDetails = async () => {
        try {
            setLoading(true);
            const response = await axiosInstance.get(`/admin/consultants/${id}`);
            if (response.data?.data) {
                setConsultant(response.data.data);
            } else {
                throw new Error('No Data');
            }
        } catch (error) {
            console.error("API failed or consultant not found, falling back to dummy data", error);
            setConsultant(DUMMY_CONSULTANT);
            toast('Viewing Dummy Data (API Unreachable)', { icon: '🧪' });
        } finally {
            setLoading(false);
        }
    };

    const handleKYCAction = async (status, rejectionReason = '') => {
        try {
            setActionLoading(true);
            await axiosInstance.put(`/admin/consultants/${id}/kyc`, {
                status,
                rejectionReason
            });
            toast.success(`KYC ${status === 'verified' ? 'approved' : 'rejected'} successfully`);
            fetchConsultantDetails();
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
            await axiosInstance.put(`/admin/consultants/${id}/status`, {
                accountStatus,
                suspensionReason
            });
            toast.success(`Consultant status updated to ${accountStatus}`);
            fetchConsultantDetails();
        } catch (error) {
            toast.error('Failed to update consultant status');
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
            <div className="flex items-center justify-center h-96">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    if (!consultant) {
        return (
            <div className="text-center py-12">
                <p className="text-slate-500">Consultant not found</p>
                <button onClick={() => navigate('/consultants')} className="mt-4 text-indigo-600 hover:text-indigo-700">
                    ← Back to Consultants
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
                        onClick={() => navigate('/consultants')}
                        className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                    >
                        <ArrowLeft size={20} />
                    </button>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">Consultant Details</h1>
                        <p className="mt-1 text-sm text-slate-500">
                            Registered on {new Date(consultant.createdAt).toLocaleDateString('en-IN')}
                        </p>
                    </div>
                </div>
                <div className="flex gap-2">
                    {getStatusBadge(consultant.accountStatus)}
                    {getKYCBadge(consultant.kyc?.kycStatus)}
                </div>
            </div>

            {/* Profile Header Card */}
            <div className="bg-white rounded-xl shadow-sm ring-1 ring-slate-200 p-6">
                <div className="flex items-start gap-6">
                    <div className="h-24 w-24 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-3xl font-bold flex-shrink-0">
                        {consultant.userId?.name?.charAt(0).toUpperCase() || 'C'}
                    </div>
                    <div className="flex-1">
                        <div className="flex items-start justify-between">
                            <div>
                                <h2 className="text-2xl font-bold text-slate-900">{consultant.userId?.name}</h2>
                                <p className="text-lg text-indigo-600 mt-1">{consultant.primaryProfession}</p>
                            </div>
                            {consultant.isVerifiedBadge && (
                                <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg">
                                    <CheckCircle size={18} />
                                    <span className="text-sm font-medium">Verified</span>
                                </div>
                            )}
                        </div>
                        <div className="grid grid-cols-3 gap-4 mt-4">
                            <div className="flex items-center gap-2 text-sm text-slate-600">
                                <Mail size={16} className="text-slate-400" />
                                {consultant.userId?.email}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-slate-600">
                                <Phone size={16} className="text-slate-400" />
                                {consultant.userId?.mobile}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-slate-600">
                                <MapPin size={16} className="text-slate-400" />
                                {consultant.userId?.city}, {consultant.userId?.state}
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
                                    <p className="mt-1 text-slate-900">{consultant.primaryProfession}</p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-slate-500">Years of Experience</label>
                                    <p className="mt-1 text-slate-900">{consultant.yearsOfExperience} years</p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-slate-500">Categories</label>
                                    <div className="mt-1 flex flex-wrap gap-2">
                                        {consultant.categories?.map((cat, idx) => (
                                            <span key={idx} className="px-2.5 py-0.5 bg-indigo-50 text-indigo-700 rounded-full text-sm">
                                                {cat}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-slate-500">Languages</label>
                                    <p className="mt-1 text-slate-900">{consultant.languages?.join(', ')}</p>
                                </div>
                            </div>
                        </div>
                        <div>
                            <label className="text-sm font-medium text-slate-500">Bio</label>
                            <p className="mt-2 text-slate-700">{consultant.bio || 'No bio provided'}</p>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-slate-900 mb-4">Performance Metrics</h3>
                            <div className="grid grid-cols-4 gap-4">
                                <div className="p-4 bg-slate-50 rounded-lg">
                                    <p className="text-sm text-slate-500">Total Sessions</p>
                                    <p className="text-2xl font-bold text-slate-900 mt-1">{consultant.metrics?.totalSessions || 0}</p>
                                </div>
                                <div className="p-4 bg-green-50 rounded-lg">
                                    <p className="text-sm text-green-600">Completed</p>
                                    <p className="text-2xl font-bold text-green-900 mt-1">{consultant.metrics?.completedSessions || 0}</p>
                                </div>
                                <div className="p-4 bg-yellow-50 rounded-lg">
                                    <p className="text-sm text-yellow-600">Cancelled</p>
                                    <p className="text-2xl font-bold text-yellow-900 mt-1">{consultant.metrics?.cancelledSessions || 0}</p>
                                </div>
                                <div className="p-4 bg-indigo-50 rounded-lg">
                                    <p className="text-sm text-indigo-600">Rating</p>
                                    <p className="text-2xl font-bold text-indigo-900 mt-1">{consultant.metrics?.averageRating?.toFixed(1) || '0.0'} ⭐</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'kyc' && (
                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-slate-900">KYC Documents</h3>
                            {consultant.kyc?.kycStatus === 'submitted' && (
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
                                {consultant.kyc?.aadhaar?.verified && (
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
                                {consultant.kyc?.pan?.verified && (
                                    <CheckCircle className="text-green-600" size={20} />
                                )}
                            </div>
                            <p className="text-sm text-slate-600 mb-2">Number: {consultant.kyc?.pan?.number?.slice(0, 2)}XXXXX{consultant.kyc?.pan?.number?.slice(-2)}</p>
                            {consultant.kyc?.pan?.documentUrl && (
                                <a
                                    href={consultant.kyc.pan.documentUrl}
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
                                {consultant.kyc?.bankAccount?.verified && (
                                    <CheckCircle className="text-green-600" size={20} />
                                )}
                            </div>
                            <div className="space-y-1 text-sm">
                                <p className="text-slate-600">Holder: {consultant.kyc?.bankAccount?.holderName}</p>
                                <p className="text-slate-600">Account: XXXXXX{consultant.kyc?.bankAccount?.accountNumber?.slice(-4)}</p>
                                <p className="text-slate-600">IFSC: {consultant.kyc?.bankAccount?.ifsc}</p>
                            </div>
                        </div>

                        {consultant.kyc?.rejectionReason && (
                            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                                <p className="text-sm font-medium text-red-900">Rejection Reason:</p>
                                <p className="text-sm text-red-700 mt-1">{consultant.kyc.rejectionReason}</p>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'services' && (
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-slate-900">Service Offerings</h3>
                        {consultant.services?.length > 0 ? (
                            consultant.services.map((service, idx) => (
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
                        {consultant.kyc?.kycStatus !== 'verified' && (
                            <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg flex items-start gap-3">
                                <AlertCircle className="text-amber-600 mt-1" size={20} />
                                <div>
                                    <h4 className="text-sm font-bold text-amber-900">Payout Dependency Warning</h4>
                                    <p className="text-xs text-amber-700 mt-1">
                                        This consultant's KYC is not yet verified. Payouts are blocked until KYC status is 'Verified'.
                                    </p>
                                </div>
                            </div>
                        )}
                        <div className="grid grid-cols-4 gap-4">
                            <div className="p-4 bg-green-50 rounded-lg border border-green-100">
                                <p className="text-sm text-green-600 font-medium">Total Earnings</p>
                                <p className="text-2xl font-bold text-green-900 mt-1">₹{consultant.earnings?.totalEarnings || 0}</p>
                            </div>
                            <div className="p-4 bg-indigo-50 rounded-lg border border-indigo-100">
                                <p className="text-sm text-indigo-600 font-medium">Wallet Balance</p>
                                <p className="text-2xl font-bold text-indigo-900 mt-1">₹{consultant.earnings?.walletBalance || 0}</p>
                                <div className="mt-2 flex items-center gap-1">
                                    <span className={`h-1.5 w-1.5 rounded-full ${consultant.kyc?.kycStatus === 'verified' ? 'bg-green-500' : 'bg-red-500'}`}></span>
                                    <span className="text-[10px] text-slate-500 uppercase font-bold tracking-tight">
                                        {consultant.kyc?.kycStatus === 'verified' ? 'Eligible for Payout' : 'Payout Blocked'}
                                    </span>
                                </div>
                            </div>
                            <div className="p-4 bg-purple-50 rounded-lg border border-purple-100">
                                <p className="text-sm text-purple-600 font-medium">Total Withdrawn</p>
                                <p className="text-2xl font-bold text-purple-900 mt-1">₹{consultant.earnings?.totalWithdrawn || 0}</p>
                            </div>
                            <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                                <p className="text-sm text-slate-600 font-medium">Commission %</p>
                                <p className="text-2xl font-bold text-slate-900 mt-1">{consultant.earnings?.platformCommission}%</p>
                            </div>
                        </div>

                        <div className="mt-8">
                            <h4 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-wider">Payout History (Razorpay References)</h4>
                            <div className="border border-slate-200 rounded-lg divide-y divide-slate-100 bg-slate-50/30 overflow-hidden">
                                <div className="p-12 text-center text-slate-400">
                                    <CreditCard className="mx-auto mb-2 opacity-20" size={32} />
                                    <p className="text-sm italic">No payout history found for this consultant.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'actions' && (
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-slate-900 mb-4">Admin Actions</h3>

                        <div className="space-y-3">
                            {consultant.accountStatus !== 'active' && (
                                <button
                                    onClick={() => handleStatusChange('active')}
                                    disabled={actionLoading}
                                    className="w-full px-4 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                                >
                                    <CheckCircle size={18} />
                                    Activate Consultant
                                </button>
                            )}

                            {consultant.accountStatus !== 'suspended' && (
                                <button
                                    onClick={() => {
                                        const reason = prompt('Suspension reason:');
                                        if (reason) handleStatusChange('suspended', reason);
                                    }}
                                    disabled={actionLoading}
                                    className="w-full px-4 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                                >
                                    <Ban size={18} />
                                    Suspend Consultant
                                </button>
                            )}

                            {consultant.accountStatus !== 'deactivated' && (
                                <button
                                    onClick={() => handleStatusChange('deactivated')}
                                    disabled={actionLoading}
                                    className="w-full px-4 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                                >
                                    <XCircle size={18} />
                                    Deactivate Consultant
                                </button>
                            )}
                        </div>

                        {consultant.suspensionReason && (
                            <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                                <p className="text-sm font-medium text-red-900">Suspension Reason:</p>
                                <p className="text-sm text-red-700 mt-1">{consultant.suspensionReason}</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ConsultantDetail;
