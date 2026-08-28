import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { RefreshCw, Search, CheckCircle2 } from 'lucide-react';

export const ReturnsView: React.FC = () => {
  const { sales, returns, processReturn, settings } = useApp();

  const [invoiceQuery, setInvoiceQuery] = useState('');
  const [selectedSale, setSelectedSale] = useState<typeof sales[0] | null>(null);
  const [returnQtyMap, setReturnQtyMap] = useState<Record<string, number>>({});
  const [returnReason, setReturnReason] = useState('Customer changed mind');

  const handleFindInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    const found = sales.find((s) => s.invoiceNumber.toLowerCase() === invoiceQuery.toLowerCase().trim());
    if (found) {
      setSelectedSale(found);
      const initialMap: Record<string, number> = {};
      found.items.forEach((item) => {
        initialMap[item.productId] = 1;
      });
      setReturnQtyMap(initialMap);
    } else {
      setSelectedSale(null);
    }
  };

  const handleConfirmReturn = () => {
    if (!selectedSale) return;

    const returnItems = selectedSale.items
      .filter((item) => (returnQtyMap[item.productId] || 0) > 0)
      .map((item) => ({
        productId: item.productId,
        quantity: returnQtyMap[item.productId] || 1,
        unitPrice: item.price,
      }));

    if (returnItems.length === 0) return;

    const success = processReturn(selectedSale.invoiceNumber, returnItems, returnReason);
    if (success) {
      setSelectedSale(null);
      setInvoiceQuery('');
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <div>
        <h1 className="text-xl font-extrabold text-white flex items-center gap-2">
          <RefreshCw className="w-5 h-5 text-amber-400" />
          <span>Returns & Refunds Processing Center</span>
        </h1>
        <p className="text-xs text-slate-400">
          Process customer returns, automatically restock inventory, and update ledger.
        </p>
      </div>

      {/* Invoice Lookup Card */}
      <div className="card-luxury p-5 rounded-2xl space-y-4">
        <h3 className="font-bold text-white text-sm">Find Invoice for Return</h3>

        <form onSubmit={handleFindInvoice} className="flex items-center gap-3">
          <div className="flex-1 flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              value={invoiceQuery}
              onChange={(e) => setInvoiceQuery(e.target.value)}
              placeholder="Type exact Invoice Number (e.g. INV-2025-001)..."
              className="w-full bg-transparent text-slate-100 placeholder-slate-500 focus:outline-none font-mono"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2 bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs rounded-xl transition shadow-lg shadow-amber-600/20"
          >
            Search Sale
          </button>
        </form>

        {selectedSale && (
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-4 animate-in fade-in">
            <div className="flex justify-between items-center text-xs">
              <div>
                <span className="font-bold text-white font-mono text-sm">{selectedSale.invoiceNumber}</span>
                <p className="text-slate-400">{selectedSale.customerName} • {selectedSale.timestamp}</p>
              </div>
              <span className="font-extrabold text-emerald-400 text-sm">
                Total Paid: {settings.currencySymbol}{selectedSale.total.toFixed(2)}
              </span>
            </div>

            {/* Line items for return selection */}
            <div className="space-y-2 text-xs">
              <label className="block text-slate-300 font-semibold">Select Line Items & Return Quantity:</label>
              {selectedSale.items.map((item) => (
                <div key={item.productId} className="flex items-center justify-between p-2.5 bg-slate-900 rounded-lg border border-slate-800">
                  <div>
                    <div className="font-medium text-slate-200">{item.name}</div>
                    <div className="text-[10px] text-slate-400">Purchased: {item.quantity} x ${item.price.toFixed(2)}</div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-slate-400">Return Qty:</span>
                    <input
                      type="number"
                      min={0}
                      max={item.quantity}
                      value={returnQtyMap[item.productId] ?? 1}
                      onChange={(e) =>
                        setReturnQtyMap({ ...returnQtyMap, [item.productId]: Math.min(item.quantity, Math.max(0, parseInt(e.target.value) || 0)) })
                      }
                      className="w-16 bg-slate-950 border border-slate-700 rounded p-1 text-center font-bold text-white"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Reason */}
            <div>
              <label className="block text-slate-400 text-xs mb-1">Reason for Return</label>
              <select
                value={returnReason}
                onChange={(e) => setReturnReason(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2 text-xs text-slate-100"
              >
                <option value="Customer changed mind">Customer changed mind</option>
                <option value="Defective or damaged product">Defective or damaged product</option>
                <option value="Wrong item ordered">Wrong item ordered</option>
                <option value="Expired item">Expired item</option>
              </select>
            </div>

            <button
              onClick={handleConfirmReturn}
              className="w-full py-2.5 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-xl text-xs transition flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Confirm Refund & Restock Inventory</span>
            </button>
          </div>
        )}
      </div>

      {/* Past Return Records */}
      <div className="card-luxury rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-slate-800 font-bold text-white text-sm">
          Return Log History ({returns.length})
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-950/60 border-b border-slate-800 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-3 px-4">Return ID</th>
                <th className="py-3 px-4">Invoice #</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Reason</th>
                <th className="py-3 px-4">Refund Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {returns.map((ret) => (
                <tr key={ret.id} className="hover:bg-slate-800/40 transition">
                  <td className="py-3 px-4 font-mono text-slate-400">{ret.id}</td>
                  <td className="py-3 px-4 font-mono font-bold text-amber-400">{ret.invoiceNumber}</td>
                  <td className="py-3 px-4 text-slate-400">{ret.date}</td>
                  <td className="py-3 px-4 text-slate-200">{ret.customerName}</td>
                  <td className="py-3 px-4 text-slate-300">{ret.reason}</td>
                  <td className="py-3 px-4 font-bold text-rose-400">
                    -{settings.currencySymbol}{ret.totalRefund.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
