import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Calendar,
    Filter,
    Search,
    Download,
    Eye,
    Flag,
    AlertCircle,
    ChevronLeft,
    ChevronRight,
    RefreshCw
} from 'lucide-react';
import api from '../../api/axiosInstance';

// Dummy data for testing
const DUMMY_BOOKINGS = [
    {
        _id: '1',
        bookingId: 'BK17354567890001',
        scheduledStartTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
        user: { _id: 'u1', name: 'Rahul Sharma' },
        consultant: { _id: 'c1', name: 'Dr. Rajesh Verma' },
        consultationType: 'video',
        duration: 30,
        payment: { totalAmount: 999, advancePayment: { status: 'success' }, balancePayment: { status: 'pending' }, refund: { status: 'none' } },
        bookingStatus: 'upcoming',
        bookingSource: 'web',
        admin: { flagged: false }
    },
    {
        _id: '2',
        bookingId: 'BK17354567890002',
        scheduledStartTime: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
        user: { _id: 'u2', name: 'Priya Patel' },
        consultant: { _id: 'c2', name: 'Meera Iyer' },
        consultationType: 'audio',
        duration: 10,
        payment: { totalAmount: 299, advancePayment: { status: 'success' }, balancePayment: { status: 'success' }, refund: { status: 'none' } },
        bookingStatus: 'upcoming',
        bookingSource: 'mobile',
        admin: { flagged: false }
    },
    {
        _id: '3',
        bookingId: 'BK17354567890003',
        scheduledStartTime: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        user: { _id: 'u3', name: 'Amit Kumar' },
        consultant: { _id: 'c3', name: 'Arjun Kapoor' },
        consultationType: 'video',
        duration: 30,
        payment: { totalAmount: 1499, advancePayment: { status: 'success' }, balancePayment: { status: 'success' }, refund: { status: 'none' } },
        bookingStatus: 'completed',
        bookingSource: 'web',
        admin: { flagged: false }
    },
    {
        _id: '4',
        bookingId: 'BK17354567890004',
        scheduledStartTime: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        user: { _id: 'u4', name: 'Sneha Reddy' },
        consultant: { _id: 'c4', name: 'Kavita Desai' },
        consultationType: 'personal',
        duration: 30,
        payment: { totalAmount: 1999, advancePayment: { status: 'success' }, balancePayment: { status: 'not_required' }, refund: { status: 'completed' } },
        bookingStatus: 'cancelled',
        bookingSource: 'web',
        admin: { flagged: true }
    },
    {
        _id: '5',
        bookingId: 'BK17354567890005',
        scheduledStartTime: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
        user: { _id: 'u5', name: 'Vikram Singh' },
        consultant: { _id: 'c5', name: 'Sanjay Gupta' },
        consultationType: 'audio',
        duration: 30,
        payment: { totalAmount: 899, advancePayment: { status: 'success' }, balancePayment: { status: 'success' }, refund: { status: 'none' } },
        bookingStatus: 'ongoing',
        bookingSource: 'mobile',
        admin: { flagged: false }
    },
    {
        _id: '6',
        bookingId: 'BK17354567890006',
        scheduledStartTime: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        user: { _id: 'u6', name: 'Anjali Mehta' },
        consultant: { _id: 'c1', name: 'Dr. Rajesh Verma' },
        consultationType: 'video',
        duration: 10,
        payment: { totalAmount: 399, advancePayment: { status: 'success' }, balancePayment: { status: 'pending' }, refund: { status: 'none' } },
        bookingStatus: 'no_show_user',
        bookingSource: 'web',
        admin: { flagged: false }
    },
    {
        _id: '7',
        bookingId: 'BK17354567890007',
        scheduledStartTime: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
        user: { _id: 'u7', name: 'Karan Malhotra' },
        consultant: { _id: 'c2', name: 'Meera Iyer' },
        consultationType: 'personal',
        duration: 30,
        payment: { totalAmount: 1299, advancePayment: { status: 'success' }, balancePayment: { status: 'pending' }, refund: { status: 'none' } },
        bookingStatus: 'upcoming',
        bookingSource: 'mobile',
        admin: { flagged: false }
    },
    {
        _id: '8',
        bookingId: 'BK17354567890008',
        scheduledStartTime: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        user: { _id: 'u8', name: 'Divya Nair' },
        consultant: { _id: 'c3', name: 'Arjun Kapoor' },
        consultationType: 'audio',
        duration: 10,
        payment: { totalAmount: 499, advancePayment: { status: 'success' }, balancePayment: { status: 'success' }, refund: { status: 'none' } },
        bookingStatus: 'completed',
        bookingSource: 'web',
        admin: { flagged: false }
    },
    {
        _id: '9',
        bookingId: 'BK17354567890009',
        scheduledStartTime: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
        user: { _id: 'u1', name: 'Rahul Sharma' },
        consultant: { _id: 'c4', name: 'Kavita Desai' },
        consultationType: 'video',
        duration: 30,
        payment: { totalAmount: 999, advancePayment: { status: 'success' }, balancePayment: { status: 'pending' }, refund: { status: 'none' } },
        bookingStatus: 'no_show_consultant',
        bookingSource: 'web',
        admin: { flagged: true }
    },
    {
        _id: '10',
        bookingId: 'BK17354567890010',
        scheduledStartTime: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
        user: { _id: 'u2', name: 'Priya Patel' },
        consultant: { _id: 'c5', name: 'Sanjay Gupta' },
        consultationType: 'video',
        duration: 30,
        payment: { totalAmount: 1099, advancePayment: { status: 'success' }, balancePayment: { status: 'pending' }, refund: { status: 'none' } },
        bookingStatus: 'upcoming',
        bookingSource: 'mobile',
        admin: { flagged: false }
    },
    {
        _id: '11',
        bookingId: 'BK17354567890011',
        scheduledStartTime: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
        user: { _id: 'u3', name: 'Amit Kumar' },
        consultant: { _id: 'c1', name: 'Dr. Rajesh Verma' },
        consultationType: 'audio',
        duration: 30,
        payment: { totalAmount: 799, advancePayment: { status: 'success' }, balancePayment: { status: 'success' }, refund: { status: 'none' } },
        bookingStatus: 'completed',
        bookingSource: 'web',
        admin: { flagged: false }
    },
    {
        _id: '12',
        bookingId: 'BK17354567890012',
        scheduledStartTime: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
        user: { _id: 'u4', name: 'Sneha Reddy' },
        consultant: { _id: 'c2', name: 'Meera Iyer' },
        consultationType: 'personal',
        duration: 30,
        payment: { totalAmount: 1999, advancePayment: { status: 'success' }, balancePayment: { status: 'not_required' }, refund: { status: 'initiated' } },
        bookingStatus: 'cancelled',
        bookingSource: 'mobile',
        admin: { flagged: false }
    },
    {
        _id: '13',
        bookingId: 'BK17354567890013',
        scheduledStartTime: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        user: { _id: 'u5', name: 'Vikram Singh' },
        consultant: { _id: 'c3', name: 'Arjun Kapoor' },
        consultationType: 'video',
        duration: 10,
        payment: { totalAmount: 399, advancePayment: { status: 'success' }, balancePayment: { status: 'pending' }, refund: { status: 'none' } },
        bookingStatus: 'upcoming',
        bookingSource: 'web',
        admin: { flagged: false }
    },
    {
        _id: '14',
        bookingId: 'BK17354567890014',
        scheduledStartTime: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
        user: { _id: 'u6', name: 'Anjali Mehta' },
        consultant: { _id: 'c4', name: 'Kavita Desai' },
        consultationType: 'audio',
        duration: 10,
        payment: { totalAmount: 299, advancePayment: { status: 'success' }, balancePayment: { status: 'success' }, refund: { status: 'none' } },
        bookingStatus: 'completed',
        bookingSource: 'web',
        admin: { flagged: false }
    },
    {
        _id: '15',
        bookingId: 'BK17354567890015',
        scheduledStartTime: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
        user: { _id: 'u7', name: 'Karan Malhotra' },
        consultant: { _id: 'c5', name: 'Sanjay Gupta' },
        consultationType: 'audio',
        duration: 30,
        payment: { totalAmount: 899, advancePayment: { status: 'success' }, balancePayment: { status: 'pending' }, refund: { status: 'none' } },
        bookingStatus: 'upcoming',
        bookingSource: 'mobile',
        admin: { flagged: false }
    }
];

const BookingList = () => {
    const navigate = useNavigate();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [useDummyData, setUseDummyData] = useState(true); // Toggle for dummy data
    const [pagination, setPagination] = useState({
        currentPage: 1,
        totalPages: 1,
        totalBookings: 0
    });

    // Filters
    const [filters, setFilters] = useState({
        search: '',
        status: '',
        consultationType: '',
        paymentStatus: '',
        startDate: '',
        endDate: '',
        page: 1,
        limit: 20
    });

    // Fetch bookings
    const fetchBookings = async () => {
        try {
            setLoading(true);

            if (useDummyData) {
                // Use dummy data for testing
                setTimeout(() => {
                    let filteredBookings = [...DUMMY_BOOKINGS];

                    // Apply filters
                    if (filters.status) {
                        filteredBookings = filteredBookings.filter(b => b.bookingStatus === filters.status);
                    }
                    if (filters.consultationType) {
                        filteredBookings = filteredBookings.filter(b => b.consultationType === filters.consultationType);
                    }
                    if (filters.search) {
                        const searchLower = filters.search.toLowerCase();
                        filteredBookings = filteredBookings.filter(b =>
                            b.bookingId.toLowerCase().includes(searchLower) ||
                            b.user.name.toLowerCase().includes(searchLower) ||
                            b.consultant.name.toLowerCase().includes(searchLower)
                        );
                    }

                    setBookings(filteredBookings);
                    setPagination({
                        currentPage: 1,
                        totalPages: 1,
                        totalBookings: filteredBookings.length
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

                const response = await api.get(`/admin/bookings?${queryParams.toString()}`);

                if (response.data.success) {
                    setBookings(response.data.data);
                    setPagination(response.data.pagination);
                }
                setLoading(false);
            }
        } catch (error) {
            console.error('Error fetching bookings:', error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, [filters, useDummyData]);

    // Handle filter change
    const handleFilterChange = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value, page: 1 }));
    };

    // Handle page change
    const handlePageChange = (newPage) => {
        setFilters(prev => ({ ...prev, page: newPage }));
    };

    // Export bookings
    const handleExport = async () => {
        try {
            const queryParams = new URLSearchParams();
            if (filters.startDate) queryParams.append('startDate', filters.startDate);
            if (filters.endDate) queryParams.append('endDate', filters.endDate);
            if (filters.status) queryParams.append('status', filters.status);

            const response = await api.get(`/admin/bookings/export?${queryParams.toString()}`);

            if (response.data.success) {
                // Convert to CSV and download
                const csvContent = convertToCSV(response.data.data);
                downloadCSV(csvContent, `bookings_${new Date().toISOString().split('T')[0]}.csv`);
            }
        } catch (error) {
            console.error('Error exporting bookings:', error);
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

    // Get status badge color
    const getStatusColor = (status) => {
        const colors = {
            upcoming: 'bg-blue-100 text-blue-700',
            ongoing: 'bg-green-100 text-green-700',
            completed: 'bg-gray-100 text-gray-700',
            cancelled: 'bg-red-100 text-red-700',
            no_show_user: 'bg-orange-100 text-orange-700',
            no_show_consultant: 'bg-orange-100 text-orange-700'
        };
        return colors[status] || 'bg-gray-100 text-gray-700';
    };

    // Get payment status badge
    const getPaymentStatusBadge = (booking) => {
        const { advancePayment, balancePayment, refund } = booking.payment;

        if (refund.status === 'completed') {
            return <span className="px-2 py-1 text-xs font-medium rounded-full bg-purple-100 text-purple-700">Refunded</span>;
        }

        if (advancePayment.status === 'success' && balancePayment.status === 'success') {
            return <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-700">Fully Paid</span>;
        }

        if (advancePayment.status === 'success') {
            return <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-700">Advance Paid</span>;
        }

        return <span className="px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-700">Failed</span>;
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
        <div className="p-2 bg-gray-50 min-h-screen">
            {/* Header */}
            <div className="mb-4 flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Bookings Management</h2>
                    <p className="text-gray-600">Manage and monitor all consultation bookings</p>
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
                                placeholder="Search by Booking ID, User, Consultant..."
                                value={filters.search}
                                onChange={(e) => handleFilterChange('search', e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                            />
                        </div>
                    </div>

                    {/* Status Filter */}
                    <select
                        value={filters.status}
                        onChange={(e) => handleFilterChange('status', e.target.value)}
                        className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    >
                        <option value="">All Statuses</option>
                        <option value="upcoming">Upcoming</option>
                        <option value="ongoing">Ongoing</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                        <option value="no_show_user">No-show (User)</option>
                        <option value="no_show_consultant">No-show (Consultant)</option>
                    </select>

                    {/* Consultation Type Filter */}
                    <select
                        value={filters.consultationType}
                        onChange={(e) => handleFilterChange('consultationType', e.target.value)}
                        className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    >
                        <option value="">All Types</option>
                        <option value="audio">Audio</option>
                        <option value="video">Video</option>
                        <option value="personal">Personal</option>
                    </select>

                    {/* Payment Status Filter */}
                    <select
                        value={filters.paymentStatus}
                        onChange={(e) => handleFilterChange('paymentStatus', e.target.value)}
                        className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    >
                        <option value="">All Payments</option>
                        <option value="advance_paid">Advance Paid</option>
                        <option value="fully_paid">Fully Paid</option>
                        <option value="failed">Failed</option>
                        <option value="refunded">Refunded</option>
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
                            onClick={fetchBookings}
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

            {/* Bookings Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                {loading ? (
                    <div className="flex items-center justify-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                    </div>
                ) : bookings.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                        <AlertCircle size={48} className="mb-4" />
                        <p className="text-lg">No bookings found</p>
                    </div>
                ) : (
                    <>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50 border-b border-gray-100">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Booking ID</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Date & Time</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">User</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Consultant</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Type</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Duration</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Amount</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Payment</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Source</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {bookings.map((booking) => (
                                        <tr key={booking._id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2">
                                                    <button
                                                        onClick={() => navigate(`/bookings/${booking._id}`)}
                                                        className="text-indigo-600 hover:text-indigo-800 font-medium"
                                                    >
                                                        {booking.bookingId}
                                                    </button>
                                                    {booking.admin?.flagged && (
                                                        <Flag size={16} className="text-red-500" />
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-900">
                                                {formatDate(booking.scheduledStartTime)}
                                            </td>
                                            <td className="px-6 py-4">
                                                <button
                                                    onClick={() => navigate(`/customers/${booking.user._id}`)}
                                                    className="text-sm text-gray-900 hover:text-indigo-600"
                                                >
                                                    {booking.user.name}
                                                </button>
                                            </td>
                                            <td className="px-6 py-4">
                                                <button
                                                    onClick={() => navigate(`/experts/${booking.consultant._id}`)}
                                                    className="text-sm text-gray-900 hover:text-indigo-600"
                                                >
                                                    {booking.consultant.name}
                                                </button>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="text-sm capitalize text-gray-700">{booking.consultationType}</span>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-700">
                                                {booking.duration} min
                                            </td>
                                            <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                                ₹{booking.payment.totalAmount}
                                            </td>
                                            <td className="px-6 py-4">
                                                {getPaymentStatusBadge(booking)}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(booking.bookingStatus)}`}>
                                                    {booking.bookingStatus.replace(/_/g, ' ')}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-sm capitalize text-gray-700">
                                                {booking.bookingSource}
                                            </td>
                                            <td className="px-6 py-4">
                                                <button
                                                    onClick={() => navigate(`/bookings/${booking._id}`)}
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
                                    {Math.min(pagination.currentPage * filters.limit, pagination.totalBookings)}
                                </span> of{' '}
                                <span className="font-medium">{pagination.totalBookings}</span> bookings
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

export default BookingList;
