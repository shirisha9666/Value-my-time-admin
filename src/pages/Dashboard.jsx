import React from 'react';
import { TrendingUp, Users, DollarSign, Activity, ArrowUpRight, ArrowDownRight, MoreHorizontal } from 'lucide-react';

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

const Dashboard = () => {
    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Dashboard Overview</h1>
                    <p className="mt-1 text-slate-500">Welcome back, Admin! Here's what's happening today.</p>
                </div>
                <div className="flex gap-3">
                    <button className="px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm">
                        Export Report
                    </button>
                    <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200">
                        Create New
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

            {/* Main Content Area */}
            <div className="grid gap-6 lg:grid-cols-3">
                {/* Chart Section Placeholder */}
                <div className="lg:col-span-2 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200/50">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-slate-900">Revenue Analytics</h3>
                        <select className="text-sm border-none bg-slate-50 rounded-lg px-3 py-1 text-slate-600 focus:ring-0">
                            <option>This Week</option>
                            <option>This Month</option>
                            <option>This Year</option>
                        </select>
                    </div>
                    <div className="h-80 flex items-center justify-center rounded-xl bg-slate-50 border border-dashed border-slate-200 text-slate-400">
                        Chart Visualization Placeholder
                    </div>
                </div>

                {/* Recent Activity / List */}
                <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200/50">
                    <h3 className="text-lg font-bold text-slate-900 mb-6">Recent Bookings</h3>
                    <div className="space-y-4">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group">
                                <div className="h-10 w-10 rounded-full bg-slate-200 flex-shrink-0" />
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold text-slate-900 truncate">Customer Booking #{1000 + i}</p>
                                    <p className="text-xs text-slate-500">2 hours ago</p>
                                </div>
                                <div className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full group-hover:bg-indigo-100 transition-colors">
                                    New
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
