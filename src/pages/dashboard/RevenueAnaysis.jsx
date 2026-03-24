import React, { useContext, useMemo } from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { DashboardContext } from './dashbordContext';

// Example API Response inserted for reference
const SAMPLE_API_RESPONSE = [
  { "_id": null, "totalRevenue": 6087.5 },
  { "_id": 4, "totalRevenue": 199 }
];

export default function RevenueAnalysis() {
     const {
        handleDashboardAnalysis,
        dashboardData,
        dashboardErrors,
        loading,
        revenue,
        revenueLoading,
        setTypeSeason,
        typeSeason,
      } = useContext(DashboardContext);
      let backendData=revenue
    
  // Process the API data to match the Recharts format: { name: string, revenue: number }
  const chartData = useMemo(() => {
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    if (!backendData || !Array.isArray(backendData)) return [];

    return backendData.map(item => {
      let label = 'Unknown';
      
      if (item._id !== null) {
        if (item._id >= 1 && item._id <= 12) {
          // Assuming _id acts as a month number (e.g. 4 -> Apr)
          label = monthNames[item._id - 1]; 
        } else {
          // Fallback if _id means something else
          label = `Period ${item._id}`;
        }
      } else {
        label = "Other/Total";
      }

      return {
        name: label,
        revenue: item.totalRevenue || 0
      };
    });
  }, [backendData]);

  // Calculate the total dynamically from the provided data array
  const totalAmount = chartData.reduce((sum, item) => sum + item.revenue, 0);

  return (
    <div className="lg:col-span-2 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200/50">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            Total Revenue Analysis
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            Total Amount: <span className="font-bold text-indigo-600">${totalAmount.toLocaleString()}</span>
          </p>
        </div>
      </div>

      {/* Dynamic Recharts Visualization */}
      <div className="h-80 w-full">
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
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
        ) : (
          <div className="flex items-center justify-center h-full text-slate-400">
            No revenue data available
          </div>
        )}
      </div>
    </div>
  );
}
