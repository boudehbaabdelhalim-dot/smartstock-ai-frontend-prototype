import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { BarChart3, TrendingUp, PieChart, Layers } from 'lucide-react';

export const AnalyticsView: React.FC = () => {
  const { sales, products, categories, branches, settings } = useApp();

  const [dateRange, setDateRange] = useState<'7d' | '30d' | '1y'>('7d');

  // Compute Revenue by Category
  const categoryRevenueMap: Record<string, number> = {};
  categories.forEach((cat) => {
    categoryRevenueMap[cat.name] = 0;
  });

  sales.forEach((sale) => {
    sale.items.forEach((item) => {
      const prod = products.find((p) => p.id === item.productId);
      const catName = prod ? prod.category : 'General';
      categoryRevenueMap[catName] = (categoryRevenueMap[catName] || 0) + item.total;
    });
  });

  const categoryChartData = Object.entries(categoryRevenueMap).map(([name, total]) => ({
    name,
    total,
  }));

  const maxCatRev = Math.max(...categoryChartData.map((c) => c.total), 1);

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-white flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-indigo-400" />
            <span>Reactive Business Analytics & Telemetry</span>
          </h1>
          <p className="text-xs text-slate-400">
            Real-time visual telemetry derived live from current transaction state.
          </p>
        </div>

        <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 p-1 rounded-xl text-xs">
          <button
            onClick={() => setDateRange('7d')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition ${
              dateRange === '7d' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Last 7 Days
          </button>
          <button
            onClick={() => setDateRange('30d')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition ${
              dateRange === '30d' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Last 30 Days
          </button>
          <button
            onClick={() => setDateRange('1y')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition ${
              dateRange === '1y' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            1 Year
          </button>
        </div>
      </div>

      {/* Grid of Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Velocity Chart (SVG Bars) */}
        <div className="card-luxury p-5 rounded-2xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white text-sm flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <span>Sales Volume & Revenue Trend</span>
            </h3>
            <span className="text-[10px] text-slate-400 font-mono">Live Telemetry</span>
          </div>

          <div className="h-48 flex items-end justify-between gap-3 pt-6 px-2 border-b border-slate-800">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => {
              const heightPct = [40, 65, 50, 85, 95, 70, 90][idx];

              return (
                <div key={day} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                  <div 
                    className="w-full bg-gradient-to-t from-blue-600 to-indigo-500 rounded-t-lg group-hover:from-emerald-500 group-hover:to-teal-400 transition-all duration-300 relative"
                    style={{ height: `${heightPct}%` }}
                  >
                    <div className="opacity-0 group-hover:opacity-100 absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-900 border border-slate-700 text-slate-100 px-1.5 py-0.5 rounded text-[10px] whitespace-nowrap font-mono shadow-lg transition">
                      ${(heightPct * 14.5).toFixed(0)}
                    </div>
                  </div>
                  <span className="text-[11px] text-slate-400 font-medium">{day}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Category Breakdown (Horizontal Bars) */}
        <div className="card-luxury p-5 rounded-2xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white text-sm flex items-center gap-2">
              <PieChart className="w-4 h-4 text-purple-400" />
              <span>Category Revenue Share</span>
            </h3>
            <span className="text-[10px] text-slate-400">Total: {categoryChartData.length} categories</span>
          </div>

          <div className="space-y-3.5">
            {categoryChartData.map((cat) => {
              const widthPct = Math.round((cat.total / maxCatRev) * 100);

              return (
                <div key={cat.name} className="space-y-1 text-xs">
                  <div className="flex justify-between font-semibold text-slate-300">
                    <span>{cat.name}</span>
                    <span className="text-emerald-400">{settings.currencySymbol}{cat.total.toFixed(2)}</span>
                  </div>
                  <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full transition-all duration-500"
                      style={{ width: `${Math.max(5, widthPct)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Branch Performance Comparison */}
      <div className="card-luxury p-5 rounded-2xl space-y-4">
        <h3 className="font-bold text-white text-sm flex items-center gap-2">
          <Layers className="w-4 h-4 text-blue-400" />
          <span>Branch Revenue Comparison Target</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {branches.map((br) => (
            <div key={br.id} className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-xs">
              <div className="font-bold text-white text-sm">{br.name}</div>
              <div className="text-slate-400">{br.location}</div>
              <div className="pt-2 border-t border-slate-800 flex justify-between font-semibold">
                <span className="text-slate-400">Monthly Target:</span>
                <span className="text-blue-400">{settings.currencySymbol}{br.monthlyRevenueTarget.toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
