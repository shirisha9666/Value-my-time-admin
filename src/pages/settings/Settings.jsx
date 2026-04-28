import React, { useState, useEffect } from 'react';
import {
    Settings as SettingsIcon,
    CreditCard,
    Calendar,
    RotateCcw,
    DollarSign,
    Users,
    ToggleLeft,
    Bell,
    Shield,
    Database,
    ChevronRight,
    Save,
    RotateCw,
    AlertTriangle,
    CheckCircle
} from 'lucide-react';
import api from '../../api/axiosInstance';
import toast from 'react-hot-toast';
import axiosInstance from '../../api/axiosInstance';

// Dummy Settings Data for Testing
const DUMMY_SETTINGS = {
    feesAndCommissions: {
        platformCommissionPercent: 20,
        taxHandling: 'inclusive',
        minBookingAmount: 99,
        roundingRule: 'round',
        updatedAt: new Date().toISOString()
    },
    bookingRules: {
        advancePaymentPercent: 50,
        balancePaymentTriggerHours: 24,
        sessionAutoEndBufferMinutes: 15,
        joinGracePeriodMinutes: 10,
        allowedDurations: [15, 30, 45, 60]
    },
    cancellationRules: {
        userCancellationWindowHours: 12,
        consultantCancellationWindowHours: 12,
        refundMatrix: [
            { hoursBeforeSession: 24, refundPercent: 100 },
            { hoursBeforeSession: 12, refundPercent: 50 },
            { hoursBeforeSession: 0, refundPercent: 0 }
        ]
    },
    payoutRules: {
        payoutCycle: 'weekly',
        minPayoutThreshold: 500,
        holdPeriodDays: 3
    },
    featureToggles: [
        { key: 'personal_meetings', name: 'Personal Meetings', description: 'Allow in-person consultations', isEnabled: false, environment: 'prod' },
        { key: 'ai_recommendations', name: 'AI Recommendations', description: 'Enable ML-based consultant sorting', isEnabled: true, environment: 'staging' }
    ]
};

const Settings = () => {
    const [activeSection, setActiveSection] = useState('fees');
    const [settings, setSettings] = useState(null);
    const [loading, setLoading] = useState(true);
    const [useDummyData, setUseDummyData] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState({});
    const [reason, setChangeReason] = useState('');

    const fetchSettings = async () => {
        setLoading(true);
        try {
            if (useDummyData) {
                setTimeout(() => {
                    setSettings(DUMMY_SETTINGS);
                    setLoading(false);
                }, 500);
            } else {
                const response = await axiosInstance.get('/api/admin/settings');
                if (response.data.success) {
                    setSettings(response.data.data);
                }
                setLoading(false);
            }
        } catch (error) {
            console.error('Fetch settings error:', error);
            toast.error('Failed to load settings');
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSettings();
    }, [useDummyData]);

    const handleEdit = (sectionData) => {
        setEditForm(JSON.parse(JSON.stringify(sectionData))); // Deep copy
        setIsEditing(true);
    };

    const handleSave = async (sectionKey) => {
        if (!reason.trim()) {
            return toast.error('Change reason is mandatory for audit trail.');
        }

        try {
            if (useDummyData) {
                setSettings(prev => ({
                    ...prev,
                    [sectionKey]: { ...prev[sectionKey], ...editForm }
                }));
                toast.success('Settings updated (Dummy Mode)');
            } else {
                await api.put('/admin/settings', {
                    section: sectionKey,
                    updates: editForm,
                    reason
                });
                toast.success('Settings saved successfully');
                fetchSettings(); // Refresh
            }
            setIsEditing(false);
            setChangeReason('');
        } catch (error) {
            toast.error('Failed to save settings');
            console.error(error);
        }
    };

    const handleToggle = async (key, currentStatus) => {
        const reason = prompt("Enter reason for toggling feature (Audit Log):");
        if (!reason) return;

        if (useDummyData) {
            setSettings(prev => ({
                ...prev,
                featureToggles: prev.featureToggles.map(f =>
                    f.key === key ? { ...f, isEnabled: !currentStatus } : f
                )
            }));
            toast.success(`Feature ${!currentStatus ? 'Enabled' : 'Disabled'} (Dummy)`);
            return;
        }

        try {
            await api.patch('/admin/settings/toggle', { key, isEnabled: !currentStatus, reason });
            toast.success('Feature toggled');
            fetchSettings();
        } catch (error) {
            toast.error('Failed to toggle feature');
        }
    };

    const sections = [
        { id: 'fees', label: 'Fees & Commissions', icon: DollarSign },
        { id: 'booking', label: 'Booking Rules', icon: Calendar },
        { id: 'cancellation', label: 'Cancellation & Refunds', icon: RotateCcw },
        { id: 'payout', label: 'Payout Rules', icon: CreditCard },
        { id: 'visibility', label: 'Consultant Visibility', icon: Users },
        { id: 'features', label: 'Feature Toggles', icon: ToggleLeft },
        { id: 'security', label: 'Security & Limits', icon: Shield },
        { id: 'metadata', label: 'System Metadata', icon: Database },
    ];

    if (loading) return <div className="p-8 text-center text-gray-500">Loading system configuration...</div>;

    return (
        <div className=" bg-gray-50 min-h-screen">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <SettingsIcon className="text-gray-700" />
                        Settings & Configuration
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">Control plane for platform rules, fees, and feature toggles.</p>
                </div>
                <button
                    onClick={() => setUseDummyData(!useDummyData)}
                    className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${useDummyData ? 'bg-indigo-100 text-indigo-700' : 'bg-green-100 text-green-700'}`}
                >
                    {useDummyData ? '🧪 Dummy Data' : '🔌 Live API'}
                </button>
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
                {/* Left Sidebar - Categories */}
                <div className="w-full lg:w-64 bg-white rounded-xl shadow-sm border border-gray-100 h-fit">
                    {sections.map(section => (
                        <button
                            key={section.id}
                            onClick={() => { setActiveSection(section.id); setIsEditing(false); }}
                            className={`w-full flex items-center justify-between px-4 py-4 text-sm font-medium transition-colors border-b border-gray-50 last:border-0
                                ${activeSection === section.id ? 'bg-indigo-50 text-indigo-700 border-l-4 border-l-indigo-600' : 'text-gray-600 hover:bg-gray-50 border-l-4 border-l-transparent'}`}
                        >
                            <div className="flex items-center gap-3">
                                <section.icon size={18} />
                                {section.label}
                            </div>
                            <ChevronRight size={16} className={`text-gray-400 ${activeSection === section.id ? 'text-indigo-500' : ''}`} />
                        </button>
                    ))}
                </div>

                {/* Right Content - Details */}
                <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    {/* Header for Section */}
                    <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-100">
                        <h2 className="text-lg font-bold text-gray-800">{sections.find(s => s.id === activeSection)?.label}</h2>
                        {!isEditing && activeSection !== 'features' && activeSection !== 'metadata' && (
                            <button
                                onClick={() => handleEdit(activeSection === 'fees' ? settings.feesAndCommissions : activeSection === 'booking' ? settings.bookingRules : settings.cancellationRules)} // Simplified mapping
                                className="px-4 py-2 bg-indigo-50 text-indigo-600 text-sm font-medium rounded-lg hover:bg-indigo-100 transition-colors"
                            >
                                Edit Configuration
                            </button>
                        )}
                        {isEditing && (
                            <div className="flex gap-2">
                                <button
                                    onClick={() => setIsEditing(false)}
                                    className="px-4 py-2 bg-gray-100 text-gray-600 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={() => handleSave(activeSection === 'fees' ? 'feesAndCommissions' : activeSection === 'booking' ? 'bookingRules' : 'cancellationRules')}
                                    className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2"
                                >
                                    <Save size={16} /> Save Changes
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Change Reason Input */}
                    {isEditing && (
                        <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                            <label className="block text-xs font-bold text-amber-800 uppercase mb-2">
                                Mandatory Change Reason (Audit Log)
                            </label>
                            <input
                                type="text"
                                value={reason}
                                onChange={(e) => setChangeReason(e.target.value)}
                                placeholder="E.g., Quarterly price revision approved by finance..."
                                className="w-full border border-amber-300 rounded p-2 text-sm focus:ring-2 focus:ring-amber-500 outline-none"
                            />
                        </div>
                    )}

                    {/* FEE SECTION */}
                    {activeSection === 'fees' && settings.feesAndCommissions && (
                        <div className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                                    <label className="text-xs font-semibold text-gray-500 uppercase">Platform Commission (%)</label>
                                    {isEditing ? (
                                        <input
                                            type="number"
                                            value={editForm.platformCommissionPercent}
                                            onChange={(e) => setEditForm({ ...editForm, platformCommissionPercent: parseFloat(e.target.value) })}
                                            className="mt-2 w-full p-2 border border-gray-300 rounded"
                                        />
                                    ) : (
                                        <div className="mt-1 text-2xl font-bold text-gray-900">{settings.feesAndCommissions.platformCommissionPercent}%</div>
                                    )}
                                </div>
                                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                                    <label className="text-xs font-semibold text-gray-500 uppercase">Tax Handling</label>
                                    {isEditing ? (
                                        <select
                                            value={editForm.taxHandling}
                                            onChange={(e) => setEditForm({ ...editForm, taxHandling: e.target.value })}
                                            className="mt-2 w-full p-2 border border-gray-300 rounded"
                                        >
                                            <option value="inclusive">Inclusive</option>
                                            <option value="exclusive">Exclusive</option>
                                        </select>
                                    ) : (
                                        <div className="mt-1 text-xl font-medium text-gray-900 capitalize">{settings.feesAndCommissions.taxHandling}</div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* PAYOUT RULES */}
                    {activeSection === 'payout' && settings.payoutRules && (
                        <div className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                                    <label className="text-xs font-semibold text-gray-500 uppercase">Payout Cycle</label>
                                    {isEditing ? (
                                        <select
                                            value={editForm.payoutCycle}
                                            onChange={(e) => setEditForm({ ...editForm, payoutCycle: e.target.value })}
                                            className="mt-2 w-full p-2 border border-gray-300 rounded"
                                        >
                                            <option value="weekly">Weekly</option>
                                            <option value="bi-weekly">Bi-Weekly</option>
                                            <option value="monthly">Monthly</option>
                                        </select>
                                    ) : (
                                        <div className="mt-1 text-xl font-medium text-gray-900 capitalize">{settings.payoutRules.payoutCycle}</div>
                                    )}
                                </div>
                                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                                    <label className="text-xs font-semibold text-gray-500 uppercase">Min Breakdown Threshold (₹)</label>
                                    {isEditing ? (
                                        <input
                                            type="number"
                                            value={editForm.minPayoutThreshold}
                                            onChange={(e) => setEditForm({ ...editForm, minPayoutThreshold: parseInt(e.target.value) })}
                                            className="mt-2 w-full p-2 border border-gray-300 rounded"
                                        />
                                    ) : (
                                        <div className="mt-1 text-2xl font-bold text-gray-900">₹{settings.payoutRules.minPayoutThreshold}</div>
                                    )}
                                </div>
                                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                                    <label className="text-xs font-semibold text-gray-500 uppercase">Hold Period (Days)</label>
                                    {isEditing ? (
                                        <input
                                            type="number"
                                            value={editForm.holdPeriodDays}
                                            onChange={(e) => setEditForm({ ...editForm, holdPeriodDays: parseInt(e.target.value) })}
                                            className="mt-2 w-full p-2 border border-gray-300 rounded"
                                        />
                                    ) : (
                                        <div className="mt-1 text-2xl font-bold text-gray-900">{settings.payoutRules.holdPeriodDays} Days</div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* FEATURE TOGGLES */}
                    {activeSection === 'features' && (
                        <div className="space-y-4">
                            {settings.featureToggles.map((feature, idx) => (
                                <div key={idx} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h3 className="font-semibold text-gray-900">{feature.name}</h3>
                                            <span className={`text-[10px] uppercase px-1.5 py-0.5 rounded ${feature.environment === 'prod' ? 'bg-red-100 text-red-600 border border-red-200' : 'bg-blue-100 text-blue-600 border border-blue-200'}`}>
                                                {feature.environment}
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-500 mt-1">{feature.description}</p>
                                    </div>
                                    <button
                                        onClick={() => handleToggle(feature.key, feature.isEnabled)}
                                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${feature.isEnabled ? 'bg-green-500' : 'bg-gray-300'}`}
                                    >
                                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${feature.isEnabled ? 'translate-x-6' : 'translate-x-1'}`} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* SYSTEM METADATA (Read Only) */}
                    {activeSection === 'metadata' && (
                        <div className="space-y-4">
                            <div className="p-4 bg-slate-800 text-slate-200 rounded-xl font-mono text-sm">
                                <p>App Version: v1.0.2</p>
                                <p>API Status: Online</p>
                                <p>Environment: Production</p>
                                <p>Last Deployment: {new Date().toLocaleDateString()}</p>
                            </div>
                        </div>
                    )}

                    {/* Placeholder for other sections */}
                    {(activeSection !== 'fees' && activeSection !== 'features' && activeSection !== 'metadata') && (
                        <div className="text-center py-10 text-gray-400">
                            Configuration UI for {activeSection} is under construction or not shown in dummy data.
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
};

export default Settings;
