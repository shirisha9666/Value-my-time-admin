import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CalendarDays, 
  CheckCircle2, 
  Video, 
  Download, 
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  UserCircle,
  XCircle,
  MoreVertical,
  Star,
  Search
} from 'lucide-react';

// Mock Data
const kpiData = [
  { id: 1, title: 'Total Consultations', value: '1,842', change: '+12.5%', isPositive: true, icon: Video, color: 'text-indigo-600', bg: 'bg-indigo-100' },
  { id: 2, title: 'Upcoming Bookings', value: '156', change: '+8.2%', isPositive: true, icon: CalendarDays, color: 'text-blue-600', bg: 'bg-blue-100' },
  { id: 3, title: 'Completed Sessions', value: '1,540', change: '+15.4%', isPositive: true, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-100' },
  { id: 4, title: 'Cancelled / No-Show', value: '146', change: '-2.1%', isPositive: false, icon: XCircle, color: 'text-rose-600', bg: 'bg-rose-100' },
];

const topExperts = [
  { id: 1, name: 'Dr. Sarah Jenkins', specialty: 'Bridal Jewelry', sessions: 145, rating: 4.9 },
  { id: 2, name: 'Michael Chen', specialty: 'Custom Designs', sessions: 120, rating: 4.8 },
  { id: 3, name: 'Jessica Taylor', specialty: 'Diamond Expert', sessions: 98, rating: 4.9 },
  { id: 4, name: 'David Miller', specialty: 'Vintage Pieces', sessions: 85, rating: 4.7 },
  { id: 5, name: 'Elena Rodriguez', specialty: 'Gemstones', sessions: 72, rating: 4.8 },
];

const recentBookings = [
  { id: 'CB-9021', customer: 'Emma Thompson', email: 'emma.t@example.com', expert: 'Dr. Sarah Jenkins', date: '2026-03-18', time: '10:00 AM', status: 'Upcoming', type: 'Video Call' },
  { id: 'CB-9022', customer: 'James Wilson', email: 'j.wilson@example.com', expert: 'Michael Chen', date: '2026-03-16', time: '11:30 AM', status: 'Completed', type: 'In-Store' },
  { id: 'CB-9023', customer: 'Sophia Chen', email: 'sophia.c@example.com', expert: 'Jessica Taylor', date: '2026-03-16', time: '09:00 AM', status: 'Completed', type: 'Video Call' },
  { id: 'CB-9024', customer: 'Robert Davis', email: 'robert.d@example.com', expert: 'David Miller', date: '2026-03-15', time: '02:00 PM', status: 'Cancelled', type: 'Video Call' },
  { id: 'CB-9025', customer: 'Olivia Martinez', email: 'olivia.m@example.com', expert: 'Elena Rodriguez', date: '2026-03-15', time: '04:30 PM', status: 'Completed', type: 'In-Store' },
  { id: 'CB-9026', customer: 'William Brown', email: 'will.b@example.com', expert: 'Dr. Sarah Jenkins', date: '2026-03-14', time: '01:00 PM', status: 'Completed', type: 'Video Call' },
];

const getStatusStyle = (status) => {
  switch (status) {
    case 'Completed': return 'bg-emerald-100 text-emerald-700 ring-emerald-600/20';
    case 'Upcoming': return 'bg-blue-100 text-blue-700 ring-blue-600/20';
    case 'Cancelled': return 'bg-rose-100 text-rose-700 ring-rose-600/20';
    default: return 'bg-gray-100 text-gray-700 ring-gray-600/20';
  }
};

export default function Reports() {
  const [dateRange, setDateRange] = useState('Last 30 Days');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredBookings = recentBookings.filter(b => 
    b.customer.toLowerCase().includes(searchTerm.toLowerCase()) || 
    b.expert.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight">Booking Consultations</h1>
            <p className="text-sm text-gray-500 mt-1">Monitor expert consultation appointments and performance.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <select 
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="appearance-none rounded-lg border border-gray-200 bg-white px-4 py-2.5 pr-10 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all cursor-pointer"
              >
                <option>Today</option>
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
                <option>This Year</option>
              </select>
              <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
            </div>
            <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all">
              <Download className="h-4 w-4" />
              Export Report
            </button>
          </div>
        </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6">
          {kpiData.map((kpi, index) => (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              key={kpi.id} 
              className="rounded-2xl bg-white p-6 border border-gray-100 shadow-sm relative overflow-hidden group hover:shadow-md transition-all duration-300"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">{kpi.title}</p>
                  <h3 className="text-3xl font-bold text-gray-900 tracking-tight">{kpi.value}</h3>
                </div>
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gray-50 group-hover:${kpi.bg} transition-colors duration-300`}>
                  <kpi.icon className={`h-6 w-6 text-gray-400 group-hover:${kpi.color} transition-colors duration-300`} />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2">
                <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${kpi.isPositive ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
                  {kpi.isPositive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                  {kpi.change}
                </div>
                <span className="text-xs text-gray-400">vs previous period</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main Chart Area */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="lg:col-span-2 rounded-2xl bg-white border border-gray-100 shadow-sm p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Consultation Volume</h2>
                <p className="text-sm text-gray-500">Daily bookings over the selected period</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1.5 text-xs text-gray-600 font-medium">
                  <div className="w-3 h-3 rounded-full bg-indigo-500"></div> Video Call
                </span>
                <span className="flex items-center gap-1.5 text-xs text-gray-600 font-medium ml-3">
                  <div className="w-3 h-3 rounded-full bg-blue-300"></div> In-Store
                </span>
              </div>
            </div>
            
            <div className="h-72 w-full flex items-end justify-between gap-2 px-2 pb-4 border-b border-gray-100 relative">
              {/* Y-axis labels */}
              <div className="absolute left-0 top-0 bottom-4 w-8 flex flex-col justify-between text-[10px] text-gray-400 font-medium py-2 pb-0">
                <span>100</span>
                <span>75</span>
                <span>50</span>
                <span>25</span>
                <span>0</span>
              </div>
              
              {/* Grid lines */}
              <div className="absolute left-8 right-0 top-0 bottom-4 flex flex-col justify-between py-2 pb-0 -z-10">
                <div className="w-full border-t border-gray-100 border-dashed"></div>
                <div className="w-full border-t border-gray-100 border-dashed"></div>
                <div className="w-full border-t border-gray-100 border-dashed"></div>
                <div className="w-full border-t border-gray-100 border-dashed"></div>
                <div className="w-full border-t border-gray-100 border-dashed pointer-events-none opacity-0"></div>
              </div>

              {/* Bars container */}
              <div className="ml-8 w-full h-full flex items-end justify-between gap-1 sm:gap-4 relative z-10 pt-4 cursor-pointer">
                {[
                  { video: 45, store: 30 },
                  { video: 60, store: 20 },
                  { video: 35, store: 40 },
                  { video: 80, store: 10 },
                  { video: 55, store: 25 },
                  { video: 90, store: 30 },
                  { video: 75, store: 45 },
                  { video: 50, store: 35 },
                  { video: 65, store: 20 },
                  { video: 40, store: 50 }
                ].map((data, i) => (
                  <div key={i} className="w-full flex items-end justify-center h-full gap-0.5 sm:gap-1 group">
                    {/* Video Bar */}
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: `${data.video}%` }}
                      transition={{ duration: 1, delay: 0.5 + (i * 0.05), type: 'spring' }}
                      className="w-full bg-indigo-500 rounded-t-sm group-hover:bg-indigo-600 transition-colors relative"
                    >
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] py-1 px-2 rounded whitespace-nowrap shadow-lg pointer-events-none z-50">
                            {data.video} Video
                        </div>
                    </motion.div>
                    {/* Store Bar */}
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: `${data.store}%` }}
                      transition={{ duration: 1, delay: 0.6 + (i * 0.05), type: 'spring' }}
                      className="w-full bg-blue-300 rounded-t-sm group-hover:bg-blue-400 transition-colors relative"
                    >
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] py-1 px-2 rounded whitespace-nowrap shadow-lg pointer-events-none z-50">
                            {data.store} Store
                        </div>
                    </motion.div>
                  </div>
                ))}
              </div>
            </div>
            {/* X-axis labels */}
            <div className="ml-8 w-full flex justify-between pt-3 text-[10px] sm:text-xs text-gray-400 font-medium px-2">
              <span>Mar 1</span>
              <span className="hidden sm:inline">Mar 4</span>
              <span>Mar 7</span>
              <span className="hidden sm:inline">Mar 10</span>
              <span>Mar 13</span>
              <span className="hidden sm:inline">Mar 16</span>
              <span>Mar 19</span>
            </div>
          </motion.div>

          {/* Top Experts */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="rounded-2xl bg-white border border-gray-100 shadow-sm p-6 overflow-hidden flex flex-col"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-900">Top Experts</h2>
              <button className="text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors">View All</button>
            </div>
            
            <div className="flex-1 overflow-y-auto pr-2 -mr-2 space-y-4">
              {topExperts.map((expert) => (
                <div key={expert.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100 group">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-indigo-600 group-hover:scale-105 transition-transform">
                      {expert.name.split(' ').map(n=>n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900 line-clamp-1">{expert.name}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{expert.specialty}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center justify-end gap-1 text-sm font-bold text-gray-900">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      {expert.rating}
                    </div>
                    <p className="text-xs font-medium text-gray-500 mt-0.5">
                      {expert.sessions} sessions
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

      
      </div>
    </div>
  );
}
