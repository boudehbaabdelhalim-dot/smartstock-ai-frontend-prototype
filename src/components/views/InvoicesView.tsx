import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { FileText, Printer, Eye, RefreshCw, QrCode } from 'lucide-react';
import { Sale } from '../../types';

export const InvoicesView: React.FC = () => {
  const { sales, settings, setActiveTab } = useApp();

  const [previewSale, setPreviewSale] = useState<Sale | null>(null);

  return (
    <div className="space-y-6 pb-12">
      <div>
        <h1 className="text-xl font-extrabold text-white flex items-center gap-2">
          <FileText className="w-5 h-5 text-cyan-400" />
          <span>Invoices & Digital Receipts ({sales.length})</span>
        </h1>
        <p className="text-xs text-slate-400">
          Official store invoices, payment verification QR codes, and return triggers.
        </p>
      </div>

      <div className="card-luxury rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-950/60 border-b border-slate-800 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-3 px-4">Invoice #</th>
                <th className="py-3 px-4">Date & Time</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Payment Method</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Total Paid</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {sales.map((s) => (
                <tr key={s.id} className="hover:bg-slate-800/40 transition">
                  <td className="py-3 px-4 font-mono font-bold text-cyan-400">{s.invoiceNumber}</td>
                  <td className="py-3 px-4 text-slate-400">{s.timestamp}</td>
                  <td className="py-3 px-4 text-slate-200 font-medium">{s.customerName}</td>
                  <td className="py-3 px-4 uppercase text-[11px] text-slate-300">{s.paymentMethod}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        s.paymentStatus === 'paid'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                      }`}
                    >
                      {s.paymentStatus}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-extrabold text-slate-100">
                    {settings.currencySymbol}{s.total.toFixed(2)}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => setPreviewSale(s)}
                        className="p-1.5 text-slate-400 hover:text-white bg-slate-800 rounded-lg hover:bg-slate-700 transition"
                        title="View Official Invoice"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setActiveTab('returns')}
                        className="p-1.5 text-slate-400 hover:text-amber-400 bg-slate-800 rounded-lg hover:bg-slate-700 transition"
                        title="Process Return"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* FULL PRINTABLE INVOICE PREVIEW MODAL */}
      {previewSale && (
        <div className="fixed inset-0 z-[999] bg-black/75 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white text-slate-900 border border-slate-300 w-full max-w-lg rounded-2xl shadow-2xl p-6 space-y-6 overflow-y-auto max-h-[90vh]">
            {/* Header / Store Info */}
            <div className="flex items-start justify-between border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-xl font-extrabold tracking-tight text-slate-900">{settings.storeName}</h2>
                <p className="text-xs text-slate-500 mt-1">{settings.address}</p>
                <p className="text-xs text-slate-500">Phone: {settings.phone}</p>
              </div>

              <div className="text-right">
                <span className="inline-block px-2.5 py-1 bg-slate-900 text-white font-mono text-xs font-bold rounded">
                  {previewSale.invoiceNumber}
                </span>
                <p className="text-[11px] text-slate-500 mt-1">{previewSale.timestamp}</p>
              </div>
            </div>

            {/* Customer & Cashier Info */}
            <div className="grid grid-cols-2 gap-4 text-xs bg-slate-50 p-3 rounded-xl border border-slate-200">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Billed To</span>
                <span className="font-bold text-slate-800">{previewSale.customerName}</span>
              </div>
              <div className="text-right">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Cashier / Staff</span>
                <span className="font-semibold text-slate-700">{previewSale.employeeName}</span>
              </div>
            </div>

            {/* Line items table */}
            <div className="border border-slate-200 rounded-xl overflow-hidden text-xs">
              <table className="w-full text-left">
                <thead className="bg-slate-100 border-b border-slate-200 text-slate-600 font-bold uppercase text-[10px]">
                  <tr>
                    <th className="py-2 px-3">Item</th>
                    <th className="py-2 px-3 text-center">Qty</th>
                    <th className="py-2 px-3 text-right">Unit Price</th>
                    <th className="py-2 px-3 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {previewSale.items.map((item, idx) => (
                    <tr key={idx}>
                      <td className="py-2.5 px-3 font-semibold text-slate-800">{item.name}</td>
                      <td className="py-2.5 px-3 text-center">{item.quantity}</td>
                      <td className="py-2.5 px-3 text-right">{settings.currencySymbol}{item.price.toFixed(2)}</td>
                      <td className="py-2.5 px-3 text-right font-bold">{settings.currencySymbol}{item.total.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Totals & Tax Breakdown */}
            <div className="flex justify-between items-start text-xs pt-2">
              {/* QR Verification Tag */}
              <div className="flex items-center gap-2 bg-slate-100 p-2.5 rounded-xl border border-slate-200">
                <QrCode className="w-8 h-8 text-slate-800" />
                <div className="text-[10px] leading-tight text-slate-600">
                  <span className="font-bold block text-slate-800">TAX QR VERIFIED</span>
                  Scan to validate authenticity
                </div>
              </div>

              <div className="w-48 space-y-1 text-slate-700">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>{settings.currencySymbol}{previewSale.subtotal.toFixed(2)}</span>
                </div>
                {previewSale.discountTotal > 0 && (
                  <div className="flex justify-between text-rose-600">
                    <span>Discount:</span>
                    <span>-{settings.currencySymbol}{previewSale.discountTotal.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-500 text-[11px]">
                  <span>Tax ({settings.taxRate}%):</span>
                  <span>{settings.currencySymbol}{previewSale.taxTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-extrabold text-slate-900 text-sm pt-2 border-t border-slate-300">
                  <span>Total Paid:</span>
                  <span>{settings.currencySymbol}{previewSale.total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Footer Message */}
            <div className="text-center text-[11px] text-slate-500 italic pt-2 border-t border-slate-200">
              "{settings.invoiceThankYouMessage}"
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 pt-2 border-t border-slate-200">
              <button
                onClick={() => window.print()}
                className="flex-1 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition"
              >
                <Printer className="w-4 h-4" /> Print Receipt
              </button>
              <button
                onClick={() => setPreviewSale(null)}
                className="px-4 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold rounded-xl text-xs transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
