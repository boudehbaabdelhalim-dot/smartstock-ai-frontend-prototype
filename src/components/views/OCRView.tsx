import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { FileCode, Upload, CheckCircle2, ShieldAlert, RefreshCw } from 'lucide-react';
import { OCRScanResult } from '../../types';

export const OCRView: React.FC = () => {
  const { approveOCRInvoice, settings, addToast } = useApp();

  const [step, setStep] = useState<'upload' | 'scanning' | 'review' | 'approved'>('upload');

  const [sampleOcrResult] = useState<OCRScanResult>({
    supplierName: 'Atlas Beverage Traders',
    invoiceNumber: 'INV-SUP-8849',
    date: '2025-02-28',
    items: [
      { name: 'Espresso Coffee Beans 1kg', quantity: 20, unitPrice: 12.00, total: 240.00, suggestedCategory: 'Beverages' },
      { name: 'Fresh Mineral Water 1.5L (6 Pack)', quantity: 50, unitPrice: 2.10, total: 105.00, suggestedCategory: 'Beverages' },
    ],
    taxAmount: 65.55,
    discountAmount: 0,
    totalAmount: 410.55,
    rawText: 'RAW OCR: INVOICE #8849 ATLAS BEVERAGE TRADERS ... TOTAL $410.55',
    confidence: 98.4,
  });

  const handleStartOcr = () => {
    setStep('scanning');
    addToast('OCR Pipeline Started', 'Extracting supplier, items & tax totals...', 'info');

    setTimeout(() => {
      setStep('review');
      addToast('OCR Extraction Complete', 'Review extracted data before approving import.', 'warning');
    }, 1800);
  };

  const handleApprove = () => {
    approveOCRInvoice(sampleOcrResult);
    setStep('approved');
  };

  return (
    <div className="space-y-6 pb-12">
      <div>
        <h1 className="text-xl font-extrabold text-white flex items-center gap-2">
          <FileCode className="w-5 h-5 text-indigo-400" />
          <span>AI Invoice OCR Document Scanner</span>
        </h1>
        <p className="text-xs text-slate-400">
          Upload physical paper invoice images to auto-extract line items & restock inventory upon approval.
        </p>
      </div>

      <div className="card-luxury p-6 rounded-2xl space-y-6 max-w-2xl mx-auto">
        {step === 'upload' && (
          <div className="text-center space-y-5 py-6">
            <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 flex items-center justify-center mx-auto">
              <Upload className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h3 className="font-bold text-white text-base">Upload Supplier Invoice Image</h3>
              <p className="text-xs text-slate-400">Supports PNG, JPG, or PDF invoice scans</p>
            </div>

            <div className="p-6 bg-slate-950 rounded-2xl border-2 border-dashed border-slate-800 hover:border-indigo-500/50 transition cursor-pointer">
              <span className="text-xs text-slate-300 font-semibold">Click to select invoice file or drop here</span>
              <p className="text-[11px] text-slate-500 mt-1">Sample Supplier Invoice Loaded</p>
            </div>

            <button
              onClick={handleStartOcr}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-indigo-600/25 transition"
            >
              Run AI OCR Field Extraction
            </button>
          </div>
        )}

        {step === 'scanning' && (
          <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
            <RefreshCw className="w-12 h-12 text-indigo-400 animate-spin" />
            <div>
              <h4 className="font-bold text-white text-base">Running Optical Character Recognition...</h4>
              <p className="text-xs text-slate-400 mt-1">Parsing lines, tax percentages, and unit costs...</p>
            </div>
          </div>
        )}

        {step === 'review' && (
          <div className="space-y-5 animate-in fade-in text-xs">
            {/* Warning Rule Alert */}
            <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3 flex items-center gap-2.5 text-amber-300 font-semibold">
              <ShieldAlert className="w-5 h-5 shrink-0" />
              <span>Notice: Stock & Supplier Ledger will NOT update until you click Approve below.</span>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
              <div className="flex justify-between font-semibold">
                <span className="text-slate-400">Extracted Supplier:</span>
                <span className="text-white">{sampleOcrResult.supplierName}</span>
              </div>
              <div className="flex justify-between font-semibold">
                <span className="text-slate-400">Invoice Number:</span>
                <span className="text-indigo-400 font-mono">{sampleOcrResult.invoiceNumber}</span>
              </div>
              <div className="flex justify-between font-semibold">
                <span className="text-slate-400">Extraction Confidence:</span>
                <span className="text-emerald-400">{sampleOcrResult.confidence}%</span>
              </div>
            </div>

            {/* Items Table */}
            <div className="space-y-2">
              <h4 className="font-bold text-slate-200">Extracted Products & Quantities:</h4>
              <div className="border border-slate-800 rounded-xl overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-slate-950 text-slate-400 uppercase text-[10px]">
                    <tr>
                      <th className="py-2 px-3">Item Name</th>
                      <th className="py-2 px-3 text-center">Qty</th>
                      <th className="py-2 px-3 text-right">Unit Cost</th>
                      <th className="py-2 px-3 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {sampleOcrResult.items.map((item, idx) => (
                      <tr key={idx} className="text-slate-300">
                        <td className="py-2 px-3 font-semibold text-slate-100">{item.name}</td>
                        <td className="py-2 px-3 text-center">{item.quantity}</td>
                        <td className="py-2 px-3 text-right">${item.unitPrice.toFixed(2)}</td>
                        <td className="py-2 px-3 text-right font-bold text-emerald-400">${item.total.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="pt-2 flex justify-between items-center text-sm font-extrabold text-white">
              <span>Total Invoice Amount:</span>
              <span className="text-emerald-400">{settings.currencySymbol}{sampleOcrResult.totalAmount.toFixed(2)}</span>
            </div>

            <div className="flex gap-3 pt-3 border-t border-slate-800">
              <button
                onClick={() => setStep('upload')}
                className="flex-1 py-2.5 bg-slate-800 text-slate-300 rounded-xl font-bold"
              >
                Discard & Rescan
              </button>
              <button
                onClick={handleApprove}
                className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold transition shadow-lg shadow-emerald-600/25 flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>APPROVE & RESTOCK INVENTORY</span>
              </button>
            </div>
          </div>
        )}

        {step === 'approved' && (
          <div className="py-8 text-center space-y-4 animate-in fade-in">
            <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/40">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h3 className="font-extrabold text-white text-lg">Purchase Order & Stock Imported Successfully!</h3>
              <p className="text-xs text-slate-400">
                Extracted items added to inventory stock and registered under {sampleOcrResult.supplierName}.
              </p>
            </div>

            <button
              onClick={() => setStep('upload')}
              className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl transition"
            >
              Scan Another Invoice
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
