import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Search,
    Shield,
    CheckCircle,
    XCircle,
    AlertCircle,
    Eye,
    RefreshCw,
    Filter,
    User
} from 'lucide-react';
import api from '../../api/axiosInstance';
import toast from 'react-hot-toast';

const DUMMY_KYC_CASES = [
    {
        _id: 'C1',
        caseId: 'KYC1735460001',
        consultant: { _id: 'cons1', primaryProfession: 'Doctor', name: 'Dr. Rajesh Koothrappali' },
        user: { name: 'Dr. Rajesh Koothrappali', email: 'rajesh@example.com' },
        status: 'submitted',
        aadhaar: { status: 'pending' },
        pan: { status: 'verified' },
        bank: { status: 'pending' },
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 30 * 60 * 1000).toISOString()
    },
    {
        _id: 'C2',
        caseId: 'KYC1735460002',
        consultant: { _id: 'cons2', primaryProfession: 'Lawyer', name: 'Adv. Priya Malhotra' },
        user: { name: 'Priya Malhotra', email: 'priya@lawfirm.in' },
        status: 'verified',
        aadhaar: { status: 'verified' },
        pan: { status: 'verified' },
        bank: { status: 'verified' },
        createdAt: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
    },
    {
        _id: 'C3',
        caseId: 'KYC1735460003',
        consultant: { _id: 'cons3', primaryProfession: 'Financial Advisor', name: 'Amit Shah' },
        user: { name: 'Amit Shah', email: 'amit@finance.com' },
        status: 're_upload_requested',
        aadhaar: { status: 'verified' },
        pan: { status: 'failed', failureReason: 'Name mismatch' },
        bank: { status: 'pending' },
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
        _id: 'C4',
        caseId: 'KYC1735460004',
        consultant: { _id: 'cons4', primaryProfession: 'Therapist', name: 'Sofia Khan' },
        user: { name: 'Sofia Khan', email: 'sofia@therapy.com' },
        status: 'failed',
        aadhaar: { status: 'failed', failureReason: 'Blurry document' },
        pan: { status: 'failed', failureReason: 'Expried' },
        bank: { status: 'failed' },
        createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString()
    }
];

const KYCList = () => {
    const navigate = useNavigate();
    const [kycCases, setKycCases] = useState([]);
    const [loading, setLoading] = useState(true);
    const [useDummyData, setUseDummyData] = useState(true);
    const [filters, setFilters] = useState({
        status: '',
        search: ''
    });

    const fetchCases = async () => {
        setLoading(true);
        try {
            if (useDummyData) {
                setTimeout(() => {
                    let filtered = [...DUMMY_KYC_CASES];
                    if (filters.status) {
                        filtered = filtered.filter(c => c.status === filters.status);
                    }
                    if (filters.search) {
                        const s = filters.search.toLowerCase();
                        filtered = filtered.filter(c =>
                            c.caseId.toLowerCase().includes(s) ||
                            c.user.name.toLowerCase().includes(s) ||
                            c.consultant.primaryProfession.toLowerCase().includes(s)
                        );
                    }
                    setKycCases(filtered);
                    setLoading(false);
                }, 500);
            } else {
                const query = new URLSearchParams(filters).toString();
                const response = await api.get(`/admin/kyc?${query}`);
                if (response.data.success) {
                    setKycCases(response.data.data);
                }
                setLoading(false);
            }
        } catch (error) {
            console.error(error);
            toast.error('Failed to load KYC cases');
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCases();
    }, [useDummyData, filters]);

    const getStatusBadge = (status) => {
        const styles = {
            submitted: 'bg-blue-100 text-blue-700',
            verified: 'bg-green-100 text-green-700',
            failed: 'bg-red-100 text-red-700',
            re_upload_requested: 'bg-yellow-100 text-yellow-700',
            not_submitted: 'bg-gray-100 text-gray-500'
        };
        const labels = {
            submitted: 'Pending Review',
            verified: 'Verified',
            failed: 'Failed',
            re_upload_requested: 'Re-upload Req',
            not_submitted: 'Not Submitted'
        };
        return (
            <span className={`px-2 py-1 text-xs font-bold rounded uppercase tracking-wide ${styles[status] || styles.not_submitted}`}>
                {labels[status]}
            </span>
        );
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 p-6 pb-0">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <Shield className="text-indigo-600" />
                        KYC & Verification
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">Verify identity documents and approve consultants for payout.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setUseDummyData(!useDummyData)}
                        className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${useDummyData ? 'bg-indigo-100 text-indigo-700' : 'bg-green-100 text-green-700'}`}
                    >
                        {useDummyData ? '🧪 Dummy Data' : '🔌 Live API'}
                    </button>
                    <button onClick={fetchCases} className="p-2 text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50">
                        <RefreshCw size={18} />
                    </button>
                </div>
            </div>

            {/* Filters */}
            <div className="px-6 mb-6">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search Case ID or Name..."
                            value={filters.search}
                            onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                        />
                    </div>
                    <select
                        value={filters.status}
                        onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
                        className="px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    >
                        <option value="">All Statuses</option>
                        <option value="submitted">Pending Review</option>
                        <option value="verified">Verified</option>
                        <option value="re_upload_requested">Re-upload Requested</option>
                        <option value="failed">Failed</option>
                    </select>
                </div>
            </div>

            {/* Table */}
            <div className="px-6 pb-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                <th className="px-6 py-4">Case ID</th>
                                <th className="px-6 py-4">Consultant</th>
                                <th className="px-6 py-4">Submitted On</th>
                                <th className="px-6 py-4">Aadhaar</th>
                                <th className="px-6 py-4">PAN</th>
                                <th className="px-6 py-4">Bank</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {loading ? (
                                <tr><td colSpan="8" className="px-6 py-8 text-center text-gray-500">Loading cases...</td></tr>
                            ) : kycCases.length === 0 ? (
                                <tr><td colSpan="8" className="px-6 py-8 text-center text-gray-500">No KYC requests found.</td></tr>
                            ) : (
                                kycCases.map(kyc => (
                                    <tr key={kyc._id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-indigo-600">
                                            {kyc.caseId}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col">
                                                <span className="font-medium text-gray-900">{kyc.user.name}</span>
                                                <span className="text-xs text-gray-500">{kyc.consultant.primaryProfession}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500">
                                            {new Date(kyc.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 text-xs">
                                            <span className={`px-1.5 py-0.5 rounded ${kyc.aadhaar.status === 'verified' ? 'bg-green-100 text-green-700' : kyc.aadhaar.status === 'failed' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600'}`}>
                                                {kyc.aadhaar.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-xs">
                                            <span className={`px-1.5 py-0.5 rounded ${kyc.pan.status === 'verified' ? 'bg-green-100 text-green-700' : kyc.pan.status === 'failed' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600'}`}>
                                                {kyc.pan.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-xs">
                                            <span className={`px-1.5 py-0.5 rounded ${kyc.bank.status === 'verified' ? 'bg-green-100 text-green-700' : kyc.bank.status === 'failed' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600'}`}>
                                                {kyc.bank.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            {getStatusBadge(kyc.status)}
                                        </td>
                                        <td className="px-6 py-4">
                                            <button
                                                onClick={() => navigate(`/kyc/${kyc._id}`)}
                                                className="px-3 py-1.5 text-sm font-medium text-indigo-600 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors flex items-center gap-1"
                                            >
                                                <Eye size={14} /> Review
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default KYCList;
