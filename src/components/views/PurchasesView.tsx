import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { getTranslation } from '../../utils/i18n';
import { ShoppingBag, Plus, Trash2, X } from 'lucide-react';

export const PurchasesView: React.FC = () => {
  const { purchases, suppliers, products, createPurchase, settings, language } = useApp();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSupplierId, setSelectedSupplierId] = useState(suppliers[0]?.id || '');
  const [items, setItems] = useState<{ productId: string; quantity: number; unitCost: number }[]>([]);

  const handleAddItemLine = () => {
    if (products.length === 0) return;
    const p = products[0];
    setItems((prev) => [
      ...prev,
      { productId: p.id, quantity: 10, unitCost: p.purchasePrice }
    ]);
  };

  const handleRemoveLine = (index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleLineChange = (index: number, key: 'productId' | 'quantity' | 'unitCost', val: any) => {
    setItems((prev) =>
      prev.map((item, i) => {
        if (i === index) {
          const updated = { ...item, [key]: val };
          if (key === 'productId') {
            const prod = products.find((p) => p.id === val);
            if (prod) updated.unitCost = prod.purchasePrice;
          }
          return updated;
        }
        return item;
      })
    );
  };

  const totalCost = items.reduce((sum, item) => sum + (item.quantity * item.unitCost), 0);

  const handleSubmitPurchase = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    const sup = suppliers.find((s) => s.id === selectedSupplierId);
    if (!sup) return;

    const formattedItems = items.map((it) => {
      const prod = products.find((p) => p.id === it.productId);
      return {
        productId: it.productId,
        name: prod ? prod.name : 'Product',
        unitCost: it.unitCost,
        quantity: it.quantity,
        totalCost: it.quantity * it.unitCost,
      };
    });

    createPurchase({
      supplierId: sup.id,
      supplierName: sup.name,
      branchId: settings.activeBranchId,
      warehouseId: settings.activeWarehouseId,
      items: formattedItems,
      taxTotal: (totalCost * 0.19),
      discountTotal: 0,
      totalCost: totalCost,
      status: 'completed',
      paymentMethod: 'Bank Transfer',
    });

    setIsModalOpen(false);
    setItems([]);
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-white flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-cyan-400" />
            <span>Purchase Orders & Procurement</span>
          </h1>
          <p className="text-xs text-slate-400">
            Create reorder POs, receive inventory & update vendor accounts.
          </p>
        </div>

        <button
          onClick={() => {
            setIsModalOpen(true);
            if (items.length === 0) handleAddItemLine();
          }}
          className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs rounded-xl transition shadow-lg shadow-cyan-600/20 flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>{getTranslation(language, 'newPurchase')}</span>
        </button>
      </div>

      {/* Purchases Data Table */}
      <div className="card-luxury rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-950/60 border-b border-slate-800 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-3 px-4">PO Number</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Supplier</th>
                <th className="py-3 px-4">Items Count</th>
                <th className="py-3 px-4">Total Amount</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {purchases.map((po) => (
                <tr key={po.id} className="hover:bg-slate-800/40 transition">
                  <td className="py-3 px-4 font-mono font-bold text-cyan-400">{po.purchaseNumber}</td>
                  <td className="py-3 px-4 text-slate-400">{po.date}</td>
                  <td className="py-3 px-4 font-semibold text-slate-200">{po.supplierName}</td>
                  <td className="py-3 px-4 text-slate-300">{po.items.length} product(s)</td>
                  <td className="py-3 px-4 font-bold text-white">
                    {settings.currencySymbol}{po.totalCost.toFixed(2)}
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-[10px] font-bold uppercase">
                      {po.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* CREATE PURCHASE ORDER MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[999] bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
              <h3 className="font-bold text-white text-base">Generate New Purchase Order</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 text-slate-400 hover:text-white rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitPurchase} className="p-6 overflow-y-auto space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Select Supplier *</label>
                <select
                  value={selectedSupplierId}
                  onChange={(e) => setSelectedSupplierId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100"
                >
                  {suppliers.map((s) => (
                    <option key={s.id} value={s.id}>{s.name} ({s.contactPerson})</option>
                  ))}
                </select>
              </div>

              {/* Line items builder */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-300">Order Items & Restock Quantities</h4>
                  <button
                    type="button"
                    onClick={handleAddItemLine}
                    className="text-xs text-cyan-400 hover:underline flex items-center gap-1 font-semibold"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Line Item
                  </button>
                </div>

                {items.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    <select
                      value={item.productId}
                      onChange={(e) => handleLineChange(idx, 'productId', e.target.value)}
                      className="flex-1 bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-100"
                    >
                      {products.map((p) => (
                        <option key={p.id} value={p.id}>{p.name} (SKU: {p.sku})</option>
                      ))}
                    </select>

                    <div className="w-24">
                      <input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => handleLineChange(idx, 'quantity', parseInt(e.target.value) || 1)}
                        placeholder="Qty"
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-100 text-center"
                      />
                    </div>

                    <div className="w-28">
                      <input
                        type="number"
                        step="0.01"
                        value={item.unitCost}
                        onChange={(e) => handleLineChange(idx, 'unitCost', parseFloat(e.target.value) || 0)}
                        placeholder="Unit Cost"
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-100 text-center"
                      />
                    </div>

                    <div className="w-24 text-right font-bold text-emerald-400">
                      {settings.currencySymbol}{(item.quantity * item.unitCost).toFixed(2)}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleRemoveLine(idx)}
                      className="p-1.5 text-slate-500 hover:text-rose-400"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="border-t border-slate-800 pt-3 flex items-center justify-between text-sm">
                <span className="text-slate-400">Total Purchase Cost:</span>
                <span className="font-extrabold text-cyan-400 text-lg">
                  {settings.currencySymbol}{totalCost.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl">
                  Cancel
                </button>
                <button type="submit" className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-xl shadow-lg shadow-cyan-600/20 transition">
                  Confirm & Receive Inventory
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
