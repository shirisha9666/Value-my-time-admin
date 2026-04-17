import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Search,
    Filter,
    Download,
    Eye,
    RefreshCw,
    ChevronLeft,
    ChevronRight,
    AlertCircle,
    TrendingUp,
    TrendingDown,
    DollarSign,
    Calendar
} from 'lucide-react';
import api from '../../api/axiosInstance';

// Comprehensive dummy transaction data
const DUMMY_TRANSACTIONS = [
    {
        _id: 'txn1',
        transactionId: 'TXN17354567890001',
        transactionType: 'customer_payment',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        user: { _id: 'u1', name: 'Rahul Sharma', role: 'user' },
        consultant: { _id: 'c1', name: 'Dr. Rajesh Verma', role: 'consultant' },
        amount: 999,
        flowDirection: 'inflow',
        paymentMethod: 'upi',
        gateway: 'razorpay',
        status: 'success',
        relatedBooking: { _id: '1', bookingId: 'BK17354567890001' },
        createdBy: 'system'
    },
    {
        _id: 'txn2',
        transactionId: 'TXN17354567890002',
        transactionType: 'customer_payment',
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        user: { _id: 'u2', name: 'Priya Patel', role: 'user' },
        consultant: { _id: 'c2', name: 'Meera Iyer', role: 'consultant' },
        amount: 299,
        flowDirection: 'inflow',
        paymentMethod: 'card',
        gateway: 'razorpay',
        status: 'success',
        relatedBooking: { _id: '2', bookingId: 'BK17354567890002' },
        createdBy: 'system'
    },
    {
        _id: 'txn3',
        transactionId: 'RFD17354567890001',
        transactionType: 'refund',
        createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
        user: { _id: 'u4', name: 'Sneha Reddy', role: 'user' },
        consultant: { _id: 'c4', name: 'Kavita Desai', role: 'consultant' },
        amount: 999.5,
        flowDirection: 'outflow',
        paymentMethod: 'upi',
        gateway: 'razorpay',
        status: 'success',
        relatedBooking: { _id: '4', bookingId: 'BK17354567890004' },
        createdBy: 'admin'
    },
    {
        _id: 'txn4',
        transactionId: 'PYT17354567890001',
        transactionType: 'consultant_payout',
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        user: null,
        consultant: { _id: 'c1', name: 'Dr. Rajesh Verma', role: 'consultant' },
        amount: 1599.2,
        flowDirection: 'outflow',
        paymentMethod: 'bank_transfer',
        gateway: 'razorpay',
        status: 'success',
        relatedBooking: null,
        payoutBatchId: 'BATCH001',
        createdBy: 'admin'
    },
    {
        _id: 'txn5',
        transactionId: 'TXN17354567890003',
        transactionType: 'customer_payment',
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        user: { _id: 'u3', name: 'Amit Kumar', role: 'user' },
        consultant: { _id: 'c3', name: 'Arjun Kapoor', role: 'consultant' },
        amount: 1499,
        flowDirection: 'inflow',
        paymentMethod: 'netbanking',
        gateway: 'razorpay',
        status: 'success',
        relatedBooking: { _id: '3', bookingId: 'BK17354567890003' },
        createdBy: 'system'
    },
    {
        _id: 'txn6',
        transactionId: 'TXN17354567890004',
        transactionType: 'customer_payment',
        createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
        user: { _id: 'u5', name: 'Vikram Singh', role: 'user' },
        consultant: { _id: 'c5', name: 'Sanjay Gupta', role: 'consultant' },
        amount: 899,
        flowDirection: 'inflow',
        paymentMethod: 'upi',
        gateway: 'razorpay',
        status: 'success',
        relatedBooking: { _id: '5', bookingId: 'BK17354567890005' },
        createdBy: 'system'
    },
    {
        _id: 'txn7',
        transactionId: 'TXN17354567890005',
        transactionType: 'customer_payment',
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        user: { _id: 'u6', name: 'Anjali Mehta', role: 'user' },
        consultant: { _id: 'c1', name: 'Dr. Rajesh Verma', role: 'consultant' },
        amount: 399,
        flowDirection: 'inflow',
        paymentMethod: 'wallet',
        gateway: 'razorpay',
        status: 'failed',
        relatedBooking: { _id: '6', bookingId: 'BK17354567890006' },
        createdBy: 'system'
    },
    {
        _id: 'txn8',
        transactionId: 'PYT17354567890002',
        transactionType: 'consultant_payout',
        createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
        user: null,
        consultant: { _id: 'c2', name: 'Meera Iyer', role: 'consultant' },
        amount: 2399.2,
        flowDirection: 'outflow',
        paymentMethod: 'bank_transfer',
        gateway: 'razorpay',
        status: 'pending',
        relatedBooking: null,
        payoutBatchId: 'BATCH002',
        createdBy: 'admin'
    },
    {
        _id: 'txn9',
        transactionId: 'FEE17354567890001',
        transactionType: 'platform_fee',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        user: null,
        consultant: null,
        amount: 199.8,
        flowDirection: 'inflow',
        paymentMethod: 'system',
        gateway: 'system',
        status: 'success',
        relatedBooking: { _id: '1', bookingId: 'BK17354567890001' },
        createdBy: 'system'
    },
    {
        _id: 'txn10',
        transactionId: 'TXN17354567890006',
        transactionType: 'customer_payment',
        createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
        user: { _id: 'u7', name: 'Karan Malhotra', role: 'user' },
        consultant: { _id: 'c3', name: 'Arjun Kapoor', role: 'consultant' },
        amount: 1299,
        flowDirection: 'inflow',
        paymentMethod: 'card',
        gateway: 'razorpay',
        status: 'success',
        relatedBooking: { _id: '7', bookingId: 'BK17354567890007' },
        createdBy: 'system'
    },
    {
        _id: 'txn11',
        transactionId: 'TXN17354567890007',
        transactionType: 'customer_payment',
        createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
        user: { _id: 'u8', name: 'Divya Nair', role: 'user' },
        consultant: { _id: 'c4', name: 'Kavita Desai', role: 'consultant' },
        amount: 499,
        flowDirection: 'inflow',
        paymentMethod: 'upi',
        gateway: 'razorpay',
        status: 'success',
        relatedBooking: { _id: '8', bookingId: 'BK17354567890008' },
        createdBy: 'system'
    },
    {
        _id: 'txn12',
        transactionId: 'RFD17354567890002',
        transactionType: 'refund',
        createdAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString(),
        user: { _id: 'u1', name: 'Rahul Sharma', role: 'user' },
        consultant: { _id: 'c4', name: 'Kavita Desai', role: 'consultant' },
        amount: 499.5,
        flowDirection: 'outflow',
        paymentMethod: 'upi',
        gateway: 'razorpay',
        status: 'processing',
        relatedBooking: { _id: '9', bookingId: 'BK17354567890009' },
        createdBy: 'admin'
    },
    {
        _id: 'txn13',
        transactionId: 'PYT17354567890003',
        transactionType: 'consultant_payout',
        createdAt: new Date(Date.now() - 11 * 24 * 60 * 60 * 1000).toISOString(),
        user: null,
        consultant: { _id: 'c3', name: 'Arjun Kapoor', role: 'consultant' },
        amount: 3199.2,
        flowDirection: 'outflow',
        paymentMethod: 'bank_transfer',
        gateway: 'razorpay',
        status: 'success',
        relatedBooking: null,
        payoutBatchId: 'BATCH003',
        createdBy: 'admin'
    },
    {
        _id: 'txn14',
        transactionId: 'TXN17354567890008',
        transactionType: 'customer_payment',
        createdAt: new Date(Date.now() - 13 * 24 * 60 * 60 * 1000).toISOString(),
        user: { _id: 'u9', name: 'Rohan Desai', role: 'user' },
        consultant: { _id: 'c5', name: 'Sanjay Gupta', role: 'consultant' },
        amount: 799,
        flowDirection: 'inflow',
        paymentMethod: 'netbanking',
        gateway: 'razorpay',
        status: 'success',
        relatedBooking: { _id: '11', bookingId: 'BK17354567890011' },
        createdBy: 'system'
    },
    {
        _id: 'txn15',
        transactionId: 'TXN17354567890009',
        transactionType: 'customer_payment',
        createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
        user: { _id: 'u10', name: 'Neha Kapoor', role: 'user' },
        consultant: { _id: 'c1', name: 'Dr. Rajesh Verma', role: 'consultant' },
        amount: 1099,
        flowDirection: 'inflow',
        paymentMethod: 'upi',
        gateway: 'razorpay',
        status: 'success',
        relatedBooking: { _id: '10', bookingId: 'BK17354567890010' },
        createdBy: 'system'
    }
];

const TransactionListHello = () => {
    const navigate = useNavigate();
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [useDummyData, setUseDummyData] = useState(true);
    const [pagination, setPagination] = useState({
        currentPage: 1,
        totalPages: 1,
        totalTransactions: 0
    });

    // Filters
    const [filters, setFilters] = useState({
        search: '',
        transactionType: '',
        status: '',
        flowDirection: '',
        paymentMethod: '',
        gateway: '',
        startDate: '',
        endDate: '',
        page: 1,
        limit: 20
    });

    // Fetch transactions
    const fetchTransactions = async () => {
        try {
            setLoading(true);

            if (useDummyData) {
                // Use dummy data
                setTimeout(() => {
                    let filteredTransactions = [...DUMMY_TRANSACTIONS];

                    // Apply filters
                    if (filters.transactionType) {
                        filteredTransactions = filteredTransactions.filter(t => t.transactionType === filters.transactionType);
                    }
                    if (filters.status) {
                        filteredTransactions = filteredTransactions.filter(t => t.status === filters.status);
                    }
                    if (filters.flowDirection) {
                        filteredTransactions = filteredTransactions.filter(t => t.flowDirection === filters.flowDirection);
                    }
                    if (filters.paymentMethod) {
                        filteredTransactions = filteredTransactions.filter(t => t.paymentMethod === filters.paymentMethod);
                    }
                    if (filters.search) {
                        const searchLower = filters.search.toLowerCase();
                        filteredTransactions = filteredTransactions.filter(t =>
                            t.transactionId.toLowerCase().includes(searchLower) ||
                            t.user?.name.toLowerCase().includes(searchLower) ||
                            t.consultant?.name.toLowerCase().includes(searchLower) ||
                            t.relatedBooking?.bookingId.toLowerCase().includes(searchLower)
                        );
                    }

                    setTransactions(filteredTransactions);
                    setPagination({
                        currentPage: 1,
                        totalPages: 1,
                        totalTransactions: filteredTransactions.length
                    });
                    setLoading(false);
                }, 500);
            } else {
                // Use real API
                const queryParams = new URLSearchParams();
                Object.keys(filters).forEach(key => {
                    if (filters[key]) {
                        queryParams.append(key, filters[key]);
                    }
                });

                const response = await api.get(`/admin/transactions?${queryParams.toString()}`);

                if (response.data.success) {
                    setTransactions(response.data.data);
                    setPagination(response.data.pagination);
                }
                setLoading(false);
            }
        } catch (error) {
            console.error('Error fetching transactions:', error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTransactions();
    }, [filters, useDummyData]);

    // Handle filter change
    const handleFilterChange = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value, page: 1 }));
    };

    // Handle page change
    const handlePageChange = (newPage) => {
        setFilters(prev => ({ ...prev, page: newPage }));
    };

    // Export transactions
    const handleExport = async () => {
        try {
            const queryParams = new URLSearchParams();
            if (filters.startDate) queryParams.append('startDate', filters.startDate);
            if (filters.endDate) queryParams.append('endDate', filters.endDate);
            if (filters.transactionType) queryParams.append('transactionType', filters.transactionType);
            if (filters.status) queryParams.append('status', filters.status);

            const response = await api.get(`/admin/transactions/export?${queryParams.toString()}`);

            if (response.data.success) {
                // Convert to CSV and download
                const csvContent = convertToCSV(response.data.data);
                downloadCSV(csvContent, `transactions_${new Date().toISOString().split('T')[0]}.csv`);
            }
        } catch (error) {
            console.error('Error exporting transactions:', error);
        }
    };

    // Convert to CSV
    const convertToCSV = (data) => {
        if (!data.length) return '';
        const headers = Object.keys(data[0]).join(',');
        const rows = data.map(row => Object.values(row).join(',')).join('\n');
        return `${headers}\n${rows}`;
    };

    // Download CSV
    const downloadCSV = (content, filename) => {
        const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    // Get transaction type badge
    const getTransactionTypeBadge = (type) => {
        const badges = {
            customer_payment: 'bg-blue-100 text-blue-700',
            refund: 'bg-purple-100 text-purple-700',
            consultant_payout: 'bg-green-100 text-green-700',
            platform_fee: 'bg-gray-100 text-gray-700'
        };
        const labels = {
            customer_payment: 'Payment',
            refund: 'Refund',
            consultant_payout: 'Payout',
            platform_fee: 'Fee'
        };
        return (
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${badges[type]}`}>
                {labels[type]}
            </span>
        );
    };

    // Get status badge
    const getStatusBadge = (status) => {
        const badges = {
            success: 'bg-green-100 text-green-700',
            pending: 'bg-yellow-100 text-yellow-700',
            failed: 'bg-red-100 text-red-700',
            refunded: 'bg-purple-100 text-purple-700',
            partially_refunded: 'bg-orange-100 text-orange-700',
            processing: 'bg-blue-100 text-blue-700'
        };
        return (
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${badges[status]}`}>
                {status.replace(/_/g, ' ')}
            </span>
        );
    };

    // Get flow direction badge
    const getFlowDirectionBadge = (direction) => {
        return direction === 'inflow' ? (
            <span className="flex items-center gap-1 text-green-600">
                <TrendingUp size={16} />
                Inflow
            </span>
        ) : (
            <span className="flex items-center gap-1 text-red-600">
                <TrendingDown size={16} />
                Outflow
            </span>
        );
    };

    // Format date
    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleString('en-IN', {
            timeZone: 'Asia/Kolkata',
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className=" bg-gray-50 min-h-screen">
            {/* Header */}
            <div className="mb-4 flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Transactions</h2>
                    <p className="text-gray-600">Financial ledger - all money movement on the platform</p>
                </div>

                {/* Toggle for Dummy Data */}
                <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-lg border border-gray-200">
                    <span className="text-sm text-gray-600">Mode:</span>
                    <button
                        onClick={() => setUseDummyData(!useDummyData)}
                        className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${useDummyData
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-green-100 text-green-700'
                            }`}
                    >
                        {useDummyData ? '🧪 Dummy Data' : '🔌 Live API'}
                    </button>
                </div>
            </div>

            {/* Filters Bar */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                    {/* Search */}
                    <div className="lg:col-span-2">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type="text"
                                placeholder="Search by Transaction ID, Booking ID, User..."
                                value={filters.search}
                                onChange={(e) => handleFilterChange('search', e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                            />
                        </div>
                    </div>

                    {/* Transaction Type Filter */}
                    <select
                        value={filters.transactionType}
                        onChange={(e) => handleFilterChange('transactionType', e.target.value)}
                        className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    >
                        <option value="">All Types</option>
                        <option value="customer_payment">Customer Payment</option>
                        <option value="refund">Refund</option>
                        <option value="consultant_payout">Consultant Payout</option>
                        <option value="platform_fee">Platform Fee</option>
                    </select>

                    {/* Status Filter */}
                    <select
                        value={filters.status}
                        onChange={(e) => handleFilterChange('status', e.target.value)}
                        className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    >
                        <option value="">All Status</option>
                        <option value="success">Success</option>
                        <option value="pending">Pending</option>
                        <option value="failed">Failed</option>
                        <option value="refunded">Refunded</option>
                        <option value="processing">Processing</option>
                    </select>

                    {/* Flow Direction Filter */}
                    <select
                        value={filters.flowDirection}
                        onChange={(e) => handleFilterChange('flowDirection', e.target.value)}
                        className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    >
                        <option value="">All Directions</option>
                        <option value="inflow">Inflow</option>
                        <option value="outflow">Outflow</option>
                    </select>
                </div>

                {/* Date Range & Actions */}
                <div className="flex flex-wrap items-center gap-4 mt-4">
                    <input
                        type="date"
                        value={filters.startDate}
                        onChange={(e) => handleFilterChange('startDate', e.target.value)}
                        className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500"
                    />
                    <span className="text-gray-500">to</span>
                    <input
                        type="date"
                        value={filters.endDate}
                        onChange={(e) => handleFilterChange('endDate', e.target.value)}
                        className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500"
                    />

                    <div className="ml-auto flex gap-2">
                        <button
                            onClick={fetchTransactions}
                            className="flex items-center gap-2 px-4 py-2 text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                            <RefreshCw size={18} />
                            Refresh
                        </button>
                        <button
                            onClick={handleExport}
                            className="flex items-center gap-2 px-4 py-2 text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors"
                        >
                            <Download size={18} />
                            Export CSV
                        </button>
                    </div>
                </div>
            </div>

            {/* Transactions Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                {loading ? (
                    <div className="flex items-center justify-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                    </div>
                ) : transactions.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                        <AlertCircle size={48} className="mb-4" />
                        <p className="text-lg">No transactions found</p>
                    </div>
                ) : (
                    <>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50 border-b border-gray-100">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Transaction ID</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Date & Time</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Type</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Related Entity</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">User / Consultant</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Amount</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Flow</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Method</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {transactions.map((transaction) => (
                                        <tr key={transaction._id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4">
                                                <button
                                                    onClick={() => navigate(`/transactions/${transaction._id}`)}
                                                    className="text-indigo-600 hover:text-indigo-800 font-medium"
                                                >
                                                    {transaction.transactionId}
                                                </button>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-900">
                                                {formatDate(transaction.createdAt)}
                                            </td>
                                            <td className="px-6 py-4">
                                                {getTransactionTypeBadge(transaction.transactionType)}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-900">
                                                {transaction.relatedBooking ? (
                                                    <button
                                                        onClick={() => navigate(`/bookings/${transaction.relatedBooking._id}`)}
                                                        className="text-indigo-600 hover:text-indigo-800"
                                                    >
                                                        {transaction.relatedBooking.bookingId}
                                                    </button>
                                                ) : transaction.payoutBatchId ? (
                                                    <span className="text-gray-600">{transaction.payoutBatchId}</span>
                                                ) : (
                                                    <span className="text-gray-400">N/A</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="text-sm">
                                                    {transaction.user && (
                                                        <div className="text-gray-900">{transaction.user.name}</div>
                                                    )}
                                                    {transaction.consultant && (
                                                        <div className="text-gray-600">{transaction.consultant.name}</div>
                                                    )}
                                                    {!transaction.user && !transaction.consultant && (
                                                        <span className="text-gray-400">System</span>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                                ₹{transaction.amount.toFixed(2)}
                                            </td>
                                            <td className="px-6 py-4 text-sm">
                                                {getFlowDirectionBadge(transaction.flowDirection)}
                                            </td>
                                            <td className="px-6 py-4 text-sm capitalize text-gray-700">
                                                {transaction.paymentMethod?.replace(/_/g, ' ') || 'N/A'}
                                            </td>
                                            <td className="px-6 py-4">
                                                {getStatusBadge(transaction.status)}
                                            </td>
                                            <td className="px-6 py-4">
                                                <button
                                                    onClick={() => navigate(`/transactions/${transaction._id}`)}
                                                    className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                                                    title="View Details"
                                                >
                                                    <Eye size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
                            <div className="text-sm text-gray-600">
                                Showing <span className="font-medium">{((pagination.currentPage - 1) * filters.limit) + 1}</span> to{' '}
                                <span className="font-medium">
                                    {Math.min(pagination.currentPage * filters.limit, pagination.totalTransactions)}
                                </span> of{' '}
                                <span className="font-medium">{pagination.totalTransactions}</span> transactions
                            </div>

                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => handlePageChange(pagination.currentPage - 1)}
                                    disabled={pagination.currentPage === 1}
                                    className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                >
                                    <ChevronLeft size={20} />
                                </button>

                                <span className="px-4 py-2 text-sm font-medium text-gray-700">
                                    Page {pagination.currentPage} of {pagination.totalPages}
                                </span>

                                <button
                                    onClick={() => handlePageChange(pagination.currentPage + 1)}
                                    disabled={pagination.currentPage === pagination.totalPages}
                                    className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                >
                                    <ChevronRight size={20} />
                                </button>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default TransactionList;
