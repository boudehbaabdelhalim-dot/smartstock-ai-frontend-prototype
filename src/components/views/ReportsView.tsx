import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { FileSpreadsheet, Download, Printer, Filter } from 'lucide-react';

export const ReportsView: React.FC = () => {
  const { sales, totalRevenue, totalExpenses, netProfit, settings, addToast } = useApp();

  const [period, setPeriod] = useState<'daily' | 'weekly' | 'monthly' | 'yearly'>('daily');
  const [moduleFilter, setModuleFilter] = useState<'all' | 'sales' | 'inventory' | 'tax'>('all');

  const handleExportCSV = () => {
    addToast('Report Exported', 'Simulated Excel/CSV report downloaded to device.', 'success');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-white flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-teal-400" />
            <span>Executive Business Reports & Exports</span>
          </h1>
          <p className="text-xs text-slate-400">
            Generate compliant financial statements, tax reports & audit logs.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold rounded-xl transition flex items-center gap-2"
          >
            <Download className="w-4 h-4 text-emerald-400" />
            <span>Export Excel</span>
          </button>
          <button
            onClick={handlePrint}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl transition flex items-center gap-2"
          >
            <Printer className="w-4 h-4" />
            <span>Print Report</span>
          </button>
        </div>
      </div>

      {/* Filter Generator Panel */}
      <div className="card-luxury p-4 rounded-2xl flex flex-wrap items-center gap-4 text-xs">
        <div className="flex items-center gap-2 text-slate-300 font-semibold">
          <Filter className="w-4 h-4 text-blue-400" />
          <span>Report Period:</span>
        </div>

        <div className="flex items-center gap-1 bg-slate-950 border border-slate-800 p-1 rounded-xl">
          {(['daily', 'weekly', 'monthly', 'yearly'] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-3 py-1 rounded-lg uppercase text-[11px] font-bold transition ${
                period === p ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        <select
          value={moduleFilter}
          onChange={(e) => setModuleFilter(e.target.value as any)}
          className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-300 focus:outline-none"
        >
          <option value="all">Full Business Executive Summary</option>
          <option value="sales">POS Sales & Invoices Only</option>
          <option value="inventory">Inventory Stock Audit</option>
          <option value="tax">VAT / Sales Tax Compliance</option>
        </select>
      </div>

      {/* Report Preview Document */}
      <div className="card-luxury p-6 rounded-2xl space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-lg font-extrabold text-white">{settings.storeName} — Official {period.toUpperCase()} Audit Report</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Generated on {new Date().toLocaleDateString()} • Tax Rate: {settings.taxRate}%
            </p>
          </div>
          <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full font-mono text-xs font-bold">
            Audit Ready
          </span>
        </div>

        {/* Report Financial Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
            <span className="text-slate-500">Gross Sales</span>
            <div className="text-base font-extrabold text-white mt-1">{settings.currencySymbol}{totalRevenue.toFixed(2)}</div>
          </div>
          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
            <span className="text-slate-500">Total Tax Collected</span>
            <div className="text-base font-extrabold text-cyan-400 mt-1">{settings.currencySymbol}{(totalRevenue * 0.19).toFixed(2)}</div>
          </div>
          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
            <span className="text-slate-500">Total Expenses</span>
            <div className="text-base font-extrabold text-rose-400 mt-1">{settings.currencySymbol}{totalExpenses.toFixed(2)}</div>
          </div>
          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
            <span className="text-slate-500">Net Business Profit</span>
            <div className="text-base font-extrabold text-emerald-400 mt-1">{settings.currencySymbol}{netProfit.toFixed(2)}</div>
          </div>
        </div>

        {/* Table of Invoices */}
        <div className="space-y-2">
          <h3 className="font-bold text-white text-xs">Included Transaction Ledger</h3>
          <div className="border border-slate-800 rounded-xl overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 uppercase text-[10px]">
                <tr>
                  <th className="py-2.5 px-3">Invoice</th>
                  <th className="py-2.5 px-3">Customer</th>
                  <th className="py-2.5 px-3">Subtotal</th>
                  <th className="py-2.5 px-3">Tax</th>
                  <th className="py-2.5 px-3 text-right">Total Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                {sales.map((s) => (
                  <tr key={s.id}>
                    <td className="py-2 px-3 font-mono text-cyan-400">{s.invoiceNumber}</td>
                    <td className="py-2 px-3">{s.customerName}</td>
                    <td className="py-2 px-3">{settings.currencySymbol}{s.subtotal.toFixed(2)}</td>
                    <td className="py-2 px-3">{settings.currencySymbol}{s.taxTotal.toFixed(2)}</td>
                    <td className="py-2 px-3 text-right font-bold text-emerald-400">{settings.currencySymbol}{s.total.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
