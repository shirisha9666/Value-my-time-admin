import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    ArrowLeft,
    User,
    Briefcase,
    CreditCard,
    Clock,
    MapPin,
    Phone,
    Mail,
    CheckCircle,
    XCircle,
    AlertCircle,
    Flag,
    MessageSquare,
    FileText,
    DollarSign,
    Calendar,
    Video,
    Mic,
    Users,
    Ban,
    RefreshCw,
    Save
} from 'lucide-react';
import api from '../../api/axiosInstance';

// Comprehensive dummy booking data
const DUMMY_BOOKING_DETAILS = {
    '1': {
        _id: '1',
        bookingId: 'BK17354567890001',
        scheduledStartTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
        scheduledEndTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000 + 30 * 60 * 1000).toISOString(),
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        user: {
            _id: 'u1',
            name: 'Rahul Sharma',
            email: 'rahul.sharma@example.com',
            mobile: '+91 9876543210',
            city: 'Mumbai',
            state: 'Maharashtra'
        },
        consultant: {
            _id: 'c1',
            name: 'Dr. Rajesh Verma',
            email: 'rajesh.verma@example.com',
            mobile: '+91 9123456780'
        },
        consultantDetails: {
            primaryProfession: 'Career Counselor',
            kyc: { kycStatus: 'verified' }
        },
        consultationType: 'video',
        duration: 30,
        payment: {
            totalAmount: 999,
            advanceAmount: 499.5,
            balanceAmount: 499.5,
            platformCommission: 20,
            consultantEarning: 799.2,
            advancePayment: {
                status: 'success',
                razorpayPaymentId: 'pay_AdvRahul001',
                razorpayOrderId: 'order_AdvRahul001',
                paidAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
            },
            balancePayment: {
                status: 'pending',
                razorpayPaymentId: null,
                razorpayOrderId: null
            },
            refund: { status: 'none', amount: 0 }
        },
        bookingStatus: 'upcoming',
        bookingSource: 'web',
        session: {
            actualStartTime: null,
            actualEndTime: null,
            durationConsumed: null,
            terminationReason: null,
            agoraChannelName: null,
            sessionQuality: null
        },
        admin: {
            flagged: false,
            notes: [],
            tags: []
        },
        auditLog: [
            {
                action: 'Booking created',
                performedByRole: 'user',
                timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
                details: { source: 'web' }
            },
            {
                action: 'Advance payment received',
                performedByRole: 'user',
                timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000 + 5 * 60 * 1000).toISOString(),
                details: { amount: 499.5, paymentId: 'pay_AdvRahul001' }
            }
        ]
    },
    '3': {
        _id: '3',
        bookingId: 'BK17354567890003',
        scheduledStartTime: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        scheduledEndTime: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 30 * 60 * 1000).toISOString(),
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        user: {
            _id: 'u3',
            name: 'Amit Kumar',
            email: 'amit.kumar@example.com',
            mobile: '+91 9876543212',
            city: 'Delhi',
            state: 'Delhi'
        },
        consultant: {
            _id: 'c3',
            name: 'Arjun Kapoor',
            email: 'arjun.kapoor@example.com',
            mobile: '+91 9123456782'
        },
        consultantDetails: {
            primaryProfession: 'Business Consultant',
            kyc: { kycStatus: 'verified' }
        },
        consultationType: 'video',
        duration: 30,
        payment: {
            totalAmount: 1499,
            advanceAmount: 749.5,
            balanceAmount: 749.5,
            platformCommission: 20,
            consultantEarning: 1199.2,
            advancePayment: {
                status: 'success',
                razorpayPaymentId: 'pay_AdvAmit003',
                razorpayOrderId: 'order_AdvAmit003',
                paidAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
            },
            balancePayment: {
                status: 'success',
                razorpayPaymentId: 'pay_BalAmit003',
                razorpayOrderId: 'order_BalAmit003',
                paidAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
            },
            refund: { status: 'none', amount: 0 }
        },
        bookingStatus: 'completed',
        bookingSource: 'web',
        session: {
            actualStartTime: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
            actualEndTime: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 30 * 60 * 1000).toISOString(),
            durationConsumed: 30,
            terminationReason: 'completed',
            agoraChannelName: 'channel_amit_arjun_003',
            sessionQuality: 'excellent'
        },
        admin: {
            flagged: false,
            notes: [
                {
                    note: 'Session completed successfully. User provided positive feedback.',
                    addedBy: { name: 'Admin User' },
                    addedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 35 * 60 * 1000).toISOString()
                }
            ],
            tags: []
        },
        auditLog: [
            {
                action: 'Booking created',
                performedByRole: 'user',
                timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
                details: { source: 'web' }
            },
            {
                action: 'Advance payment received',
                performedByRole: 'user',
                timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
                details: { amount: 749.5 }
            },
            {
                action: 'Balance payment received',
                performedByRole: 'user',
                timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
                details: { amount: 749.5 }
            },
            {
                action: 'Session started',
                performedByRole: 'consultant',
                timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
                details: { consultationType: 'video' }
            },
            {
                action: 'Session completed',
                performedByRole: 'consultant',
                timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 30 * 60 * 1000).toISOString(),
                details: { duration: 30, quality: 'excellent' }
            }
        ]
    },
    '4': {
        _id: '4',
        bookingId: 'BK17354567890004',
        scheduledStartTime: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        scheduledEndTime: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000 + 30 * 60 * 1000).toISOString(),
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        user: {
            _id: 'u4',
            name: 'Sneha Reddy',
            email: 'sneha.reddy@example.com',
            mobile: '+91 9876543213',
            city: 'Hyderabad',
            state: 'Telangana'
        },
        consultant: {
            _id: 'c4',
            name: 'Kavita Desai',
            email: 'kavita.desai@example.com',
            mobile: '+91 9123456783'
        },
        consultantDetails: {
            primaryProfession: 'Financial Advisor',
            kyc: { kycStatus: 'verified' }
        },
        consultationType: 'personal',
        duration: 30,
        payment: {
            totalAmount: 1999,
            advanceAmount: 999.5,
            balanceAmount: 999.5,
            platformCommission: 20,
            consultantEarning: 1599.2,
            advancePayment: {
                status: 'success',
                razorpayPaymentId: 'pay_AdvSneha004',
                razorpayOrderId: 'order_AdvSneha004',
                paidAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString()
            },
            balancePayment: {
                status: 'not_required',
                razorpayPaymentId: null,
                razorpayOrderId: null
            },
            refund: {
                status: 'completed',
                amount: 999.5,
                reason: 'User requested cancellation due to schedule conflict',
                razorpayRefundId: 'rfnd_Sneha004'
            }
        },
        bookingStatus: 'cancelled',
        bookingSource: 'web',
        session: {
            actualStartTime: null,
            actualEndTime: null,
            durationConsumed: null,
            terminationReason: null,
            agoraChannelName: null,
            sessionQuality: null
        },
        admin: {
            flagged: true,
            flaggedReason: 'Refund processed - verify with finance team',
            notes: [
                {
                    note: 'User cancelled 48 hours before session. Full refund processed.',
                    addedBy: { name: 'Finance Admin' },
                    addedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000).toISOString()
                },
                {
                    note: 'Refund completed successfully via Razorpay.',
                    addedBy: { name: 'Finance Admin' },
                    addedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000 + 3 * 60 * 60 * 1000).toISOString()
                }
            ],
            tags: ['refund', 'flagged']
        },
        auditLog: [
            {
                action: 'Booking created',
                performedByRole: 'user',
                timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
                details: { source: 'web' }
            },
            {
                action: 'Advance payment received',
                performedByRole: 'user',
                timestamp: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
                details: { amount: 999.5 }
            },
            {
                action: 'Booking cancelled by user',
                performedByRole: 'user',
                timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
                details: { reason: 'Schedule conflict' }
            },
            {
                action: 'Refund initiated',
                performedByRole: 'admin',
                timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000).toISOString(),
                details: { amount: 999.5, refundType: 'full' }
            },
            {
                action: 'Refund completed',
                performedByRole: 'admin',
                timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000 + 3 * 60 * 60 * 1000).toISOString(),
                details: { razorpayRefundId: 'rfnd_Sneha004' }
            }
        ]
    }
};

const BookingDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [booking, setBooking] = useState(null);
    const [loading, setLoading] = useState(true);
    const [useDummyData, setUseDummyData] = useState(true); // Toggle for dummy data
    const [activeTab, setActiveTab] = useState('overview');
    const [newNote, setNewNote] = useState('');
    const [actionLoading, setActionLoading] = useState(false);

    // Fetch booking details
    const fetchBookingDetails = async () => {
        try {
            setLoading(true);

            if (useDummyData) {
                // Use dummy data
                setTimeout(() => {
                    const dummyBooking = DUMMY_BOOKING_DETAILS[id];
                    if (dummyBooking) {
                        setBooking(dummyBooking);
                    } else {
                        setBooking(null);
                    }
                    setLoading(false);
                }, 500);
            } else {
                // Use real API
                const response = await api.get(`/admin/bookings/${id}`);
                if (response.data.success) {
                    setBooking(response.data.data);
                }
                setLoading(false);
            }
        } catch (error) {
            console.error('Error fetching booking details:', error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookingDetails();
    }, [id, useDummyData]);

    // Add admin note
    const handleAddNote = async () => {
        if (!newNote.trim()) return;

        try {
            setActionLoading(true);
            const response = await api.post(`/admin/bookings/${id}/notes`, { note: newNote });

            if (response.data.success) {
                setNewNote('');
                fetchBookingDetails();
            }
        } catch (error) {
            console.error('Error adding note:', error);
        } finally {
            setActionLoading(false);
        }
    };

    // Flag booking
    const handleFlagBooking = async () => {
        const reason = prompt('Enter reason for flagging:');
        if (!reason) return;

        try {
            setActionLoading(true);
            const response = await api.patch(`/admin/bookings/${id}/flag`, {
                reason,
                tag: 'flagged'
            });

            if (response.data.success) {
                fetchBookingDetails();
            }
        } catch (error) {
            console.error('Error flagging booking:', error);
        } finally {
            setActionLoading(false);
        }
    };

    // Mark as no-show
    const handleMarkNoShow = async (noShowBy) => {
        if (!confirm(`Mark this booking as no-show by ${noShowBy}?`)) return;

        try {
            setActionLoading(true);
            const response = await api.patch(`/admin/bookings/${id}/no-show`, { noShowBy });

            if (response.data.success) {
                fetchBookingDetails();
            }
        } catch (error) {
            console.error('Error marking no-show:', error);
        } finally {
            setActionLoading(false);
        }
    };

    // Cancel booking
    const handleCancelBooking = async () => {
        const reason = prompt('Enter cancellation reason:');
        if (!reason) return;

        if (!confirm('Are you sure you want to cancel this booking?')) return;

        try {
            setActionLoading(true);
            const response = await api.patch(`/admin/bookings/${id}/cancel`, { reason });

            if (response.data.success) {
                fetchBookingDetails();
            }
        } catch (error) {
            console.error('Error cancelling booking:', error);
        } finally {
            setActionLoading(false);
        }
    };

    // Initiate refund
    const handleInitiateRefund = async () => {
        const amount = prompt('Enter refund amount:');
        if (!amount || isNaN(amount)) return;

        const reason = prompt('Enter refund reason:');
        if (!reason) return;

        try {
            setActionLoading(true);
            const response = await api.post(`/admin/bookings/${id}/refund`, {
                amount: parseFloat(amount),
                reason,
                refundType: parseFloat(amount) === booking.payment.totalAmount ? 'full' : 'partial'
            });

            if (response.data.success) {
                alert('Refund initiated successfully');
                fetchBookingDetails();
            }
        } catch (error) {
            console.error('Error initiating refund:', error);
            alert(error.response?.data?.message || 'Failed to initiate refund');
        } finally {
            setActionLoading(false);
        }
    };

    // Format date
    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleString('en-IN', {
            timeZone: 'Asia/Kolkata',
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    // Get consultation type icon
    const getConsultationIcon = (type) => {
        const icons = {
            audio: <Mic size={20} />,
            video: <Video size={20} />,
            personal: <Users size={20} />
        };
        return icons[type] || <Calendar size={20} />;
    };

    // Get status color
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

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    if (!booking) {
        return (
            <div className="flex flex-col items-center justify-center h-screen">
                <AlertCircle size={64} className="text-gray-400 mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Booking Not Found</h2>
                <button
                    onClick={() => navigate('/bookings')}
                    className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                >
                    Back to Bookings
                </button>
            </div>
        );
    }

    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            {/* Header */}
            <div className="mb-6">
                <button
                    onClick={() => navigate('/bookings')}
                    className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
                >
                    <ArrowLeft size={20} />
                    Back to Bookings
                </button>

                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">
                            Booking Details
                        </h1>
                        <div className="flex items-center gap-4">
                            <span className="text-lg font-medium text-gray-600">{booking.bookingId}</span>
                            <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(booking.bookingStatus)}`}>
                                {booking.bookingStatus.replace(/_/g, ' ')}
                            </span>
                            {booking.admin?.flagged && (
                                <span className="flex items-center gap-1 px-3 py-1 text-sm font-medium rounded-full bg-red-100 text-red-700">
                                    <Flag size={14} />
                                    Flagged
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="flex gap-2">
                        <button
                            onClick={handleFlagBooking}
                            disabled={actionLoading}
                            className="flex items-center gap-2 px-4 py-2 text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50"
                        >
                            <Flag size={18} />
                            Flag
                        </button>
                        <button
                            onClick={fetchBookingDetails}
                            className="flex items-center gap-2 px-4 py-2 text-white bg-indigo-600 rounded-lg hover:bg-indigo-700"
                        >
                            <RefreshCw size={18} />
                            Refresh
                        </button>
                    </div>
                </div>
            </div>

            {/* Booking Summary Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Booking Summary</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div>
                        <p className="text-sm text-gray-500 mb-1">Consultation Type</p>
                        <div className="flex items-center gap-2 text-gray-900 font-medium">
                            {getConsultationIcon(booking.consultationType)}
                            <span className="capitalize">{booking.consultationType}</span>
                        </div>
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 mb-1">Duration</p>
                        <p className="text-gray-900 font-medium">{booking.duration} minutes</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 mb-1">Scheduled Time</p>
                        <p className="text-gray-900 font-medium">{formatDate(booking.scheduledStartTime)}</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 mb-1">Created On</p>
                        <p className="text-gray-900 font-medium">{formatDate(booking.createdAt)}</p>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
                <div className="border-b border-gray-100">
                    <nav className="flex gap-8 px-6">
                        {[
                            { id: 'overview', label: 'Overview', icon: FileText },
                            { id: 'payment', label: 'Payment Details', icon: CreditCard },
                            { id: 'session', label: 'Session Details', icon: Video },
                            { id: 'audit', label: 'Audit Log', icon: Clock },
                            { id: 'notes', label: 'Admin Notes', icon: MessageSquare }
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-2 py-4 border-b-2 transition-colors ${activeTab === tab.id
                                    ? 'border-indigo-600 text-indigo-600'
                                    : 'border-transparent text-gray-600 hover:text-gray-900'
                                    }`}
                            >
                                <tab.icon size={18} />
                                {tab.label}
                            </button>
                        ))}
                    </nav>
                </div>

                <div className="p-6">
                    {/* Overview Tab */}
                    {activeTab === 'overview' && (
                        <div className="space-y-6">
                            {/* User Details */}
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    <User size={20} />
                                    User Details
                                </h3>
                                <div className="bg-gray-50 rounded-lg p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-500 mb-1">Name</p>
                                        <button
                                            onClick={() => navigate(`/customers/${booking.user._id}`)}
                                            className="text-indigo-600 hover:text-indigo-800 font-medium"
                                        >
                                            {booking.user.name}
                                        </button>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 mb-1">Email</p>
                                        <p className="text-gray-900">{booking.user.email}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 mb-1">Mobile</p>
                                        <p className="text-gray-900">{booking.user.mobile}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 mb-1">Location</p>
                                        <p className="text-gray-900">{booking.user.city}, {booking.user.state}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Consultant Details */}
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    <Briefcase size={20} />
                                    Consultant Details
                                </h3>
                                <div className="bg-gray-50 rounded-lg p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-500 mb-1">Name</p>
                                        <button
                                            onClick={() => navigate(`/experts/${booking.consultant._id}`)}
                                            className="text-indigo-600 hover:text-indigo-800 font-medium"
                                        >
                                            {booking.consultant.name}
                                        </button>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 mb-1">Email</p>
                                        <p className="text-gray-900">{booking.consultant.email}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 mb-1">Mobile</p>
                                        <p className="text-gray-900">{booking.consultant.mobile}</p>
                                    </div>
                                    {booking.consultantDetails && (
                                        <>
                                            <div>
                                                <p className="text-sm text-gray-500 mb-1">Expertise</p>
                                                <p className="text-gray-900">{booking.consultantDetails.primaryProfession}</p>
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-500 mb-1">KYC Status</p>
                                                <span className={`px-2 py-1 text-xs font-medium rounded-full ${booking.consultantDetails.kyc.kycStatus === 'verified'
                                                    ? 'bg-green-100 text-green-700'
                                                    : 'bg-yellow-100 text-yellow-700'
                                                    }`}>
                                                    {booking.consultantDetails.kyc.kycStatus}
                                                </span>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Payment Tab */}
                    {activeTab === 'payment' && (
                        <div className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="bg-indigo-50 rounded-lg p-4">
                                    <p className="text-sm text-indigo-600 mb-1">Total Amount</p>
                                    <p className="text-2xl font-bold text-indigo-900">₹{booking.payment.totalAmount}</p>
                                </div>
                                <div className="bg-green-50 rounded-lg p-4">
                                    <p className="text-sm text-green-600 mb-1">Advance Paid</p>
                                    <p className="text-2xl font-bold text-green-900">₹{booking.payment.advanceAmount}</p>
                                    <p className="text-xs text-green-600 mt-1">
                                        {booking.payment.advancePayment.status === 'success' ? '✓ Paid' : '✗ Pending'}
                                    </p>
                                </div>
                                <div className="bg-blue-50 rounded-lg p-4">
                                    <p className="text-sm text-blue-600 mb-1">Balance Amount</p>
                                    <p className="text-2xl font-bold text-blue-900">₹{booking.payment.balanceAmount}</p>
                                    <p className="text-xs text-blue-600 mt-1">
                                        {booking.payment.balancePayment.status === 'success' ? '✓ Paid' : '✗ Pending'}
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-gray-50 rounded-lg p-4">
                                    <h4 className="font-semibold text-gray-900 mb-3">Platform Commission</h4>
                                    <p className="text-gray-600">{booking.payment.platformCommission}%</p>
                                    <p className="text-lg font-bold text-gray-900 mt-2">
                                        ₹{(booking.payment.totalAmount * booking.payment.platformCommission / 100).toFixed(2)}
                                    </p>
                                </div>
                                <div className="bg-gray-50 rounded-lg p-4">
                                    <h4 className="font-semibold text-gray-900 mb-3">Consultant Earning</h4>
                                    <p className="text-gray-600">80% of total</p>
                                    <p className="text-lg font-bold text-gray-900 mt-2">₹{booking.payment.consultantEarning}</p>
                                </div>
                            </div>

                            {/* Transaction IDs */}
                            <div className="bg-gray-50 rounded-lg p-4">
                                <h4 className="font-semibold text-gray-900 mb-3">Transaction Details</h4>
                                <div className="space-y-2">
                                    <div>
                                        <p className="text-sm text-gray-500">Advance Payment ID</p>
                                        <p className="text-gray-900 font-mono text-sm">{booking.payment.advancePayment.razorpayPaymentId || 'N/A'}</p>
                                    </div>
                                    {booking.payment.balancePayment.razorpayPaymentId && (
                                        <div>
                                            <p className="text-sm text-gray-500">Balance Payment ID</p>
                                            <p className="text-gray-900 font-mono text-sm">{booking.payment.balancePayment.razorpayPaymentId}</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Refund Section */}
                            {booking.payment.refund.status !== 'none' && (
                                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                                    <h4 className="font-semibold text-purple-900 mb-3">Refund Information</h4>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-sm text-purple-600">Status</p>
                                            <p className="text-purple-900 font-medium capitalize">{booking.payment.refund.status}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-purple-600">Amount</p>
                                            <p className="text-purple-900 font-medium">₹{booking.payment.refund.amount}</p>
                                        </div>
                                        {booking.payment.refund.reason && (
                                            <div className="col-span-2">
                                                <p className="text-sm text-purple-600">Reason</p>
                                                <p className="text-purple-900">{booking.payment.refund.reason}</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* Refund Action */}
                            <button
                                onClick={handleInitiateRefund}
                                disabled={actionLoading || booking.payment.refund.status === 'completed'}
                                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <DollarSign size={20} />
                                Initiate Refund
                            </button>
                        </div>
                    )}

                    {/* Session Tab */}
                    {activeTab === 'session' && (
                        <div className="space-y-6">
                            {booking.session.actualStartTime ? (
                                <>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        <div className="bg-gray-50 rounded-lg p-4">
                                            <p className="text-sm text-gray-500 mb-1">Actual Start Time</p>
                                            <p className="text-gray-900 font-medium">{formatDate(booking.session.actualStartTime)}</p>
                                        </div>
                                        <div className="bg-gray-50 rounded-lg p-4">
                                            <p className="text-sm text-gray-500 mb-1">Actual End Time</p>
                                            <p className="text-gray-900 font-medium">{formatDate(booking.session.actualEndTime)}</p>
                                        </div>
                                        <div className="bg-gray-50 rounded-lg p-4">
                                            <p className="text-sm text-gray-500 mb-1">Duration Consumed</p>
                                            <p className="text-gray-900 font-medium">{booking.session.durationConsumed || 0} minutes</p>
                                        </div>
                                    </div>

                                    {booking.session.terminationReason && (
                                        <div className="bg-gray-50 rounded-lg p-4">
                                            <p className="text-sm text-gray-500 mb-1">Termination Reason</p>
                                            <p className="text-gray-900 font-medium capitalize">{booking.session.terminationReason.replace(/_/g, ' ')}</p>
                                        </div>
                                    )}

                                    {booking.session.sessionQuality && (
                                        <div className="bg-gray-50 rounded-lg p-4">
                                            <p className="text-sm text-gray-500 mb-1">Session Quality</p>
                                            <p className="text-gray-900 font-medium capitalize">{booking.session.sessionQuality}</p>
                                        </div>
                                    )}

                                    {booking.session.agoraChannelName && (
                                        <div className="bg-gray-50 rounded-lg p-4">
                                            <p className="text-sm text-gray-500 mb-1">Agora Channel</p>
                                            <p className="text-gray-900 font-mono text-sm">{booking.session.agoraChannelName}</p>
                                        </div>
                                    )}
                                </>
                            ) : (
                                <div className="text-center py-12">
                                    <AlertCircle size={48} className="mx-auto text-gray-400 mb-4" />
                                    <p className="text-gray-600">Session has not started yet</p>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Audit Log Tab */}
                    {activeTab === 'audit' && (
                        <div className="space-y-4">
                            {booking.auditLog && booking.auditLog.length > 0 ? (
                                <div className="space-y-3">
                                    {booking.auditLog.map((log, index) => (
                                        <div key={index} className="flex gap-4 pb-4 border-b border-gray-100 last:border-0">
                                            <div className="flex-shrink-0 w-2 h-2 mt-2 rounded-full bg-indigo-600"></div>
                                            <div className="flex-1">
                                                <p className="text-gray-900 font-medium">{log.action}</p>
                                                <p className="text-sm text-gray-500 mt-1">
                                                    {formatDate(log.timestamp)} • {log.performedByRole}
                                                </p>
                                                {log.details && Object.keys(log.details).length > 0 && (
                                                    <div className="mt-2 text-sm text-gray-600">
                                                        {JSON.stringify(log.details, null, 2)}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-12">
                                    <FileText size={48} className="mx-auto text-gray-400 mb-4" />
                                    <p className="text-gray-600">No audit logs available</p>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Admin Notes Tab */}
                    {activeTab === 'notes' && (
                        <div className="space-y-6">
                            {/* Add Note Form */}
                            <div className="bg-gray-50 rounded-lg p-4">
                                <h4 className="font-semibold text-gray-900 mb-3">Add Internal Note</h4>
                                <textarea
                                    value={newNote}
                                    onChange={(e) => setNewNote(e.target.value)}
                                    placeholder="Enter your note here..."
                                    rows={4}
                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                />
                                <button
                                    onClick={handleAddNote}
                                    disabled={actionLoading || !newNote.trim()}
                                    className="mt-3 flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50"
                                >
                                    <Save size={18} />
                                    Add Note
                                </button>
                            </div>

                            {/* Existing Notes */}
                            <div>
                                <h4 className="font-semibold text-gray-900 mb-3">Previous Notes</h4>
                                {booking.admin?.notes && booking.admin.notes.length > 0 ? (
                                    <div className="space-y-3">
                                        {booking.admin.notes.map((note, index) => (
                                            <div key={index} className="bg-white border border-gray-200 rounded-lg p-4">
                                                <p className="text-gray-900">{note.note}</p>
                                                <p className="text-sm text-gray-500 mt-2">
                                                    {formatDate(note.addedAt)} • {note.addedBy?.name || 'Admin'}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-8 text-gray-500">
                                        No notes added yet
                                    </div>
                                )}
                            </div>

                            {/* Tags */}
                            {booking.admin?.tags && booking.admin.tags.length > 0 && (
                                <div>
                                    <h4 className="font-semibold text-gray-900 mb-3">Tags</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {booking.admin.tags.map((tag, index) => (
                                            <span key={index} className="px-3 py-1 text-sm font-medium rounded-full bg-indigo-100 text-indigo-700">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Action Buttons */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Admin Actions</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <button
                        onClick={() => handleMarkNoShow('user')}
                        disabled={actionLoading || booking.bookingStatus !== 'upcoming'}
                        className="flex items-center justify-center gap-2 px-4 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <XCircle size={18} />
                        Mark No-show (User)
                    </button>
                    <button
                        onClick={() => handleMarkNoShow('consultant')}
                        disabled={actionLoading || booking.bookingStatus !== 'upcoming'}
                        className="flex items-center justify-center gap-2 px-4 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <XCircle size={18} />
                        Mark No-show (Consultant)
                    </button>
                    <button
                        onClick={handleCancelBooking}
                        disabled={actionLoading || booking.bookingStatus === 'cancelled'}
                        className="flex items-center justify-center gap-2 px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <Ban size={18} />
                        Cancel Booking
                    </button>
                    <button
                        onClick={() => navigate(`/support/new?bookingId=${booking._id}`)}
                        className="flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                        <MessageSquare size={18} />
                        Open Support Ticket
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BookingDetail;
