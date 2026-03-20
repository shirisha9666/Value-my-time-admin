import React, { useState } from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const DUMMY_DATA = {
  Week: [
    { name: 'Mon', revenue: 4500 },
    { name: 'Tue', revenue: 5200 },
    { name: 'Wed', revenue: 3800 },
    { name: 'Thu', revenue: 6100 },
    { name: 'Fri', revenue: 7500 },
    { name: 'Sat', revenue: 9800 },
    { name: 'Sun', revenue: 8400 },
  ],
  Month: [
    { name: 'W1', revenue: 28000 },
    { name: 'W2', revenue: 32500 },
    { name: 'W3', revenue: 35000 },
    { name: 'W4', revenue: 41000 },
  ],
  Year: [
    { name: 'Jan', revenue: 145000 },
    { name: 'Feb', revenue: 138000 },
    { name: 'Mar', revenue: 165000 },
    { name: 'Apr', revenue: 182000 },
    { name: 'May', revenue: 175000 },
    { name: 'Jun', revenue: 210000 },
  ]
};

export default function RevenueAnalysis() {
  const [typeSeason, setTypeSeason] = useState("Week");

  return (
   
      <div className="lg:col-span-2 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200/50">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-slate-900">
            Revenue Analytics
          </h3>
          <div className="flex bg-slate-100 rounded-lg p-1">
            {["Week", "Month", "Year"].map((t) => (
              <button
                key={t}
                onClick={() => setTypeSeason(t)}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
                  t === typeSeason 
                    ? "bg-white text-indigo-600 shadow-sm" 
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Recharts Chart Integrated Statically */}
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={DUMMY_DATA[typeSeason]} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="name" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 12 }}
                dy={10}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 12 }}
                tickFormatter={(val) => `$${val >= 1000 ? (val / 1000) + 'k' : val}`}
                dx={-10}
              />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                itemStyle={{ color: '#4f46e5', fontWeight: 'bold' }}
              />
              <Area 
                type="monotone" 
                dataKey="revenue" 
                stroke="#4f46e5" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorRevenue)" 
                activeDot={{ r: 6, strokeWidth: 0, fill: '#4f46e5' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    
  );
}
