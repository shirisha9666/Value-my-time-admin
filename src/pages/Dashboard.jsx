import React from 'react';
import {
    TrendingUp,
    Users,
    DollarSign,
    Activity,
    ArrowUpRight,
    ArrowDownRight,
    MoreHorizontal,
    Plus,
    Shield,
    FileText,
    Settings
} from 'lucide-react';
import { Link } from 'react-router-dom';

const StatCard = ({ title, value, change, icon: Icon, trend, color, gradient }) => (
    <div className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition-all hover:shadow-lg hover:ring-indigo-100">
        <div className={`absolute top-0 right-0 p-4 opacity-10 transition-transform group-hover:scale-110 group-hover:rotate-12`}>
            <Icon size={64} className={color} />
        </div>

        <div className="flex items-center justify-between mb-4">
            <div className={`rounded-xl p-3 ${gradient} text-white shadow-md`}>
                <Icon size={22} />
            </div>
            <button className="text-slate-400 hover:text-slate-600 transition-colors">
                <MoreHorizontal size={20} />
            </button>
        </div>

        <div>
            <p className="text-sm font-medium text-slate-500">{title}</p>
            <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-bold text-slate-900 tracking-tight">{value}</span>
            </div>
        </div>

        <div className="mt-4 flex items-center text-sm">
            <span className={`flex items-center gap-1 font-semibold ${trend === 'up' ? 'text-emerald-600' : 'text-rose-600'}`}>
                {trend === 'up' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                {change}
            </span>
            <span className="ml-2 text-slate-400">vs last month</span>
        </div>
    </div>
);

const QuickAction = ({ to, icon: Icon, label, color }) => (
    <Link
        to={to}
        className="flex flex-col items-center justify-center p-4 bg-white rounded-xl shadow-sm border border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all group"
    >
        <div className={`p-3 rounded-full bg-slate-50 ${color} group-hover:scale-110 transition-transform mb-2`}>
            <Icon size={20} />
        </div>
        <span className="text-xs font-semibold text-slate-700">{label}</span>
    </Link>
);

const Dashboard = () => {
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Dashboard Overview</h1>
                    <p className="mt-1 text-sm text-slate-500">Welcome back! Here's your daily platform summary.</p>
                </div>
                <div className="flex gap-2">
                    <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50">
                        Download Report
                    </button>
                    <button className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 shadow-sm shadow-indigo-200">
                        View Analytics
                    </button>
                </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard
                    title="Total Revenue"
                    value="₹45,231.89"
                    change="20.1%"
                    trend="up"
                    icon={DollarSign}
                    color="text-indigo-600"
                    gradient="bg-gradient-to-br from-indigo-500 to-indigo-600"
                />
                <StatCard
                    title="Active Customers"
                    value="2,345"
                    change="15.2%"
                    trend="up"
                    icon={Users}
                    color="text-purple-600"
                    gradient="bg-gradient-to-br from-purple-500 to-purple-600"
                />
                <StatCard
                    title="Active Experts"
                    value="156"
                    change="5.4%"
                    trend="down"
                    icon={TrendingUp}
                    color="text-blue-600"
                    gradient="bg-gradient-to-br from-blue-500 to-blue-600"
                />
                <StatCard
                    title="Booking Rate"
                    value="85.2%"
                    change="4.3%"
                    trend="up"
                    icon={Activity}
                    color="text-emerald-600"
                    gradient="bg-gradient-to-br from-emerald-500 to-emerald-600"
                />
            </div>

            {/* Quick Actions Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
                <QuickAction to="/consultants" icon={Plus} label="Add Consultant" color="text-indigo-600" />
                <QuickAction to="/kyc" icon={Shield} label="Verify KYC" color="text-emerald-600" />
                <QuickAction to="/bookings" icon={FileText} label="View Bookings" color="text-blue-600" />
                <QuickAction to="/settings" icon={Settings} label="Settings" color="text-slate-600" />
            </div>

            {/* Main Content Area */}
            <div className="grid gap-6 lg:grid-cols-3">
                {/* Chart Section Placeholder */}
                <div className="lg:col-span-2 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200/50">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-slate-900">Revenue Analytics</h3>
                        <div className="flex bg-slate-100 rounded-lg p-1">
                            {['Week', 'Month', 'Year'].map(t => (
                                <button key={t} className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${t === 'Week' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
                                    {t}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="h-80 flex flex-col items-center justify-center rounded-xl bg-slate-50 border border-dashed border-slate-200 text-slate-400">
                        <Activity size={32} className="mb-2 opacity-50" />
                        <span className="text-sm font-medium">Analytics Chart Visualization</span>
                        <span className="text-xs text-slate-400 mt-1">(Requires Chart.js integration)</span>
                    </div>
                </div>

                {/* Recent Activity / List */}
                <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200/50">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-slate-900">Recent Bookings</h3>
                        <Link to="/bookings" className="text-xs font-medium text-indigo-600 hover:text-indigo-700">View All</Link>
                    </div>

                    <div className="space-y-4">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group">
                                <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 text-xs font-bold ring-2 ring-white shadow-sm flex-shrink-0">
                                    {['JD', 'AS', 'MK', 'LR', 'PT'][i - 1]}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold text-slate-900 truncate">Consultation #{2024 + i}</p>
                                    <p className="text-xs text-slate-500">Video Call • {i * 15} mins ago</p>
                                </div>
                                <div className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100 group-hover:bg-emerald-100 transition-colors">
                                    Paid
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
