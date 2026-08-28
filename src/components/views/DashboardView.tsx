import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { getTranslation } from '../../utils/i18n';
import { 
  TrendingUp, TrendingDown, DollarSign, ShoppingCart, 
  AlertTriangle, Sparkles, ArrowRight, Package, 
  Clock, Eye, Play
} from 'lucide-react';
import { Sale } from '../../types';

export const DashboardView: React.FC = () => {
  const { 
    totalRevenue, netProfit, totalExpenses, sales, 
    lowStockCount, products, aiInsights, settings, language, 
    setActiveTab, generateRandomSale, runAutopilotFix 
  } = useApp();

  const [selectedSale, setSelectedSale] = useState<Sale | null>(null);

  const pendingInsights = aiInsights.filter((i) => !i.resolved);

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-blue-950/60 via-slate-900 to-indigo-950/60 border border-blue-500/20 rounded-2xl p-5 shadow-xl">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-blue-400 uppercase tracking-widest bg-blue-500/10 px-2.5 py-0.5 rounded-full border border-blue-500/20">
              {getTranslation(language, 'goodMorning')}
            </span>
            <span className="text-xs text-slate-400">• {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}</span>
          </div>
          <h1 className="text-xl md:text-2xl font-extrabold text-white tracking-tight">
            {settings.storeName}
          </h1>
          <p className="text-xs text-slate-300">
            Real-time business telemetry & AI autopilot decision hub.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={generateRandomSale}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-semibold rounded-xl transition flex items-center gap-2 shadow-sm"
          >
            <Play className="w-3.5 h-3.5 text-emerald-400" />
            <span>Simulate Sale Order</span>
          </button>
          
          <button
            onClick={() => setActiveTab('pos')}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl transition shadow-lg shadow-blue-600/25 flex items-center gap-2"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>{getTranslation(language, 'newSale')}</span>
          </button>
        </div>
      </div>

      {/* Reactive KPI Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Revenue Card */}
        <div className="card-luxury p-4 rounded-2xl relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">{getTranslation(language, 'revenue')}</span>
            <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-xl">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-extrabold text-white">
              {settings.currencySymbol}{totalRevenue.toFixed(2)}
            </div>
            <div className="flex items-center gap-1.5 mt-1 text-[11px] text-emerald-400">
              <TrendingUp className="w-3 h-3" />
              <span>+18.4% from last period</span>
            </div>
          </div>
        </div>

        {/* Profit Card */}
        <div className="card-luxury p-4 rounded-2xl relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">{getTranslation(language, 'profit')}</span>
            <div className="p-2 bg-blue-500/10 text-blue-400 rounded-xl">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-extrabold text-white">
              {settings.currencySymbol}{netProfit.toFixed(2)}
            </div>
            <div className="flex items-center gap-1.5 mt-1 text-[11px] text-blue-400">
              <span>Margin: {totalRevenue > 0 ? ((netProfit / totalRevenue) * 100).toFixed(1) : 0}%</span>
            </div>
          </div>
        </div>

        {/* Expenses Card */}
        <div className="card-luxury p-4 rounded-2xl relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">{getTranslation(language, 'expenses')}</span>
            <div className="p-2 bg-rose-500/10 text-rose-400 rounded-xl">
              <TrendingDown className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-extrabold text-white">
              {settings.currencySymbol}{totalExpenses.toFixed(2)}
            </div>
            <div className="flex items-center gap-1.5 mt-1 text-[11px] text-slate-400">
              <span>Operational costs logged</span>
            </div>
          </div>
        </div>

        {/* Low Stock Warning Card */}
        <div 
          onClick={() => setActiveTab('inventory')}
          className="card-luxury p-4 rounded-2xl relative overflow-hidden cursor-pointer hover:border-amber-500/40 transition"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">{getTranslation(language, 'lowStockAlerts')}</span>
            <div className={`p-2 rounded-xl ${lowStockCount > 0 ? 'bg-amber-500/10 text-amber-400' : 'bg-slate-800 text-slate-400'}`}>
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-extrabold text-white flex items-center gap-2">
              <span>{lowStockCount}</span>
              <span className="text-xs font-normal text-slate-400">items low</span>
            </div>
            <div className="flex items-center justify-between mt-1 text-[11px] text-amber-400">
              <span>Click to view inventory</span>
              <ArrowRight className="w-3 h-3" />
            </div>
          </div>
        </div>
      </div>

      {/* AI Business Manager Executive Alerts */}
      {pendingInsights.length > 0 && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse" />
              <h3 className="text-sm font-bold text-white tracking-wide">AI Autopilot Executive Briefing</h3>
            </div>
            <button 
              onClick={() => setActiveTab('ai-center')}
              className="text-xs text-blue-400 hover:underline flex items-center gap-1"
            >
              Open AI Center <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {pendingInsights.slice(0, 2).map((insight) => (
              <div 
                key={insight.id}
                className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5 flex flex-col justify-between gap-3 hover:border-indigo-500/30 transition"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-semibold text-slate-100 text-xs">{insight.title}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                      {insight.confidenceScore}% AI Confidence
                    </span>
                  </div>
                  <p className="text-slate-400 text-xs leading-relaxed">{insight.description}</p>
                </div>

                {insight.actionLabel && (
                  <button
                    onClick={() => runAutopilotFix(insight.id)}
                    className="self-start px-3 py-1.5 bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white border border-indigo-500/30 rounded-lg text-xs font-semibold transition"
                  >
                    ⚡ {insight.actionLabel}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Grid: Recent Transactions & Top Selling Products */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Recent Transactions Table */}
        <div className="lg:col-span-2 card-luxury rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-400" />
              <h3 className="text-sm font-bold text-white">{getTranslation(language, 'recentTransactions')}</h3>
            </div>
            <button
              onClick={() => setActiveTab('invoices')}
              className="text-xs text-blue-400 hover:underline flex items-center gap-1"
            >
              View All Invoices <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px] tracking-wider">
                  <th className="py-2.5 px-3">Invoice</th>
                  <th className="py-2.5 px-3">Customer</th>
                  <th className="py-2.5 px-3">Items</th>
                  <th className="py-2.5 px-3">Method</th>
                  <th className="py-2.5 px-3">Amount</th>
                  <th className="py-2.5 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {sales.slice(0, 5).map((sale) => (
                  <tr key={sale.id} className="hover:bg-slate-800/40 transition">
                    <td className="py-3 px-3 font-mono font-medium text-slate-200">{sale.invoiceNumber}</td>
                    <td className="py-3 px-3 text-slate-300">{sale.customerName}</td>
                    <td className="py-3 px-3 text-slate-400">{sale.items.length} item(s)</td>
                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 bg-slate-800 rounded text-[11px] text-slate-300 uppercase">
                        {sale.paymentMethod}
                      </span>
                    </td>
                    <td className="py-3 px-3 font-bold text-emerald-400">
                      {settings.currencySymbol}{sale.total.toFixed(2)}
                    </td>
                    <td className="py-3 px-3 text-right">
                      <button
                        onClick={() => setSelectedSale(sale)}
                        className="p-1.5 text-slate-400 hover:text-white bg-slate-800 rounded-lg hover:bg-slate-700 transition"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Top Products */}
        <div className="card-luxury rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4 text-emerald-400" />
              <h3 className="text-sm font-bold text-white">{getTranslation(language, 'topProducts')}</h3>
            </div>
            <button
              onClick={() => setActiveTab('products')}
              className="text-xs text-blue-400 hover:underline"
            >
              All Products
            </button>
          </div>

          <div className="space-y-3">
            {products.slice(0, 5).map((product) => (
              <div 
                key={product.id}
                className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-slate-700 transition"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center text-slate-300 font-semibold text-xs border border-slate-700/50">
                    {product.name[0]}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-200 text-xs truncate max-w-[130px]">{product.name}</div>
                    <div className="text-[10px] text-slate-400">Stock: {product.stock} {product.unit}s</div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-bold text-slate-100 text-xs">
                    {settings.currencySymbol}{product.sellingPrice.toFixed(2)}
                  </div>
                  <div className="text-[10px] text-emerald-400 font-medium">
                    Margin {(((product.sellingPrice - product.purchasePrice) / product.sellingPrice) * 100).toFixed(0)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sale Detail Drawer / Modal */}
      {selectedSale && (
        <div className="fixed inset-0 z-[999] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-2xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="font-bold text-white text-base">Invoice {selectedSale.invoiceNumber}</h3>
                <p className="text-xs text-slate-400">{selectedSale.timestamp} • {selectedSale.customerName}</p>
              </div>
              <button onClick={() => setSelectedSale(null)} className="text-slate-400 hover:text-white text-sm bg-slate-800 px-2 py-1 rounded">
                Close
              </button>
            </div>

            <div className="space-y-2 max-h-60 overflow-y-auto">
              {selectedSale.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs p-2 bg-slate-950/60 rounded-lg">
                  <div>
                    <div className="font-medium text-slate-200">{item.name}</div>
                    <div className="text-[10px] text-slate-400">Qty: {item.quantity} x {settings.currencySymbol}{item.price.toFixed(2)}</div>
                  </div>
                  <div className="font-bold text-slate-100">{settings.currencySymbol}{item.total.toFixed(2)}</div>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-800 pt-3 space-y-1 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Payment Method</span>
                <span className="uppercase text-slate-200">{selectedSale.paymentMethod}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Subtotal</span>
                <span>{settings.currencySymbol}{selectedSale.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold text-emerald-400 text-sm pt-2 border-t border-slate-800">
                <span>Total Paid</span>
                <span>{settings.currencySymbol}{selectedSale.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
