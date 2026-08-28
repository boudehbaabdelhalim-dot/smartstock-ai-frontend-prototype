import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Layers, AlertTriangle, ArrowRightLeft, Plus } from 'lucide-react';

export const InventoryView: React.FC = () => {
  const { products, warehouses, addStock, transferStock, settings } = useApp();

  const [selectedWarehouse, setSelectedWarehouse] = useState<string>('all');
  const [transferModal, setTransferModal] = useState<{ productId: string; name: string } | null>(null);
  const [transferQty, setTransferQty] = useState('10');
  const [fromWh, setFromWh] = useState('wh-1');
  const [toWh, setToWh] = useState('wh-2');

  const totalStockValue = products.reduce((sum, p) => sum + (p.stock * p.purchasePrice), 0);
  const totalRetailValue = products.reduce((sum, p) => sum + (p.stock * p.sellingPrice), 0);
  const lowStockItems = products.filter((p) => p.stock <= p.minStock);
  const outOfStockItems = products.filter((p) => p.stock <= 0);

  const handleTransferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!transferModal) return;
    const qty = parseInt(transferQty) || 0;
    if (qty > 0 && fromWh !== toWh) {
      transferStock(transferModal.productId, qty, fromWh, toWh);
    }
    setTransferModal(null);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Title */}
      <div>
        <h1 className="text-xl font-extrabold text-white flex items-center gap-2">
          <Layers className="w-5 h-5 text-blue-400" />
          <span>Inventory Telemetry & Movement</span>
        </h1>
        <p className="text-xs text-slate-400">
          Monitor valuation, low safety thresholds, and cross-warehouse movements.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card-luxury p-4 rounded-2xl">
          <span className="text-xs text-slate-400">Total Stock Cost Value</span>
          <div className="text-2xl font-extrabold text-white mt-2">
            {settings.currencySymbol}{totalStockValue.toFixed(2)}
          </div>
          <span className="text-[11px] text-slate-400">At purchase price</span>
        </div>

        <div className="card-luxury p-4 rounded-2xl">
          <span className="text-xs text-slate-400">Total Potential Retail Value</span>
          <div className="text-2xl font-extrabold text-emerald-400 mt-2">
            {settings.currencySymbol}{totalRetailValue.toFixed(2)}
          </div>
          <span className="text-[11px] text-emerald-400 font-medium">Expected revenue</span>
        </div>

        <div className="card-luxury p-4 rounded-2xl">
          <span className="text-xs text-slate-400">Low Stock Risk</span>
          <div className="text-2xl font-extrabold text-amber-400 mt-2">
            {lowStockItems.length} items
          </div>
          <span className="text-[11px] text-amber-400">Below minimum safety</span>
        </div>

        <div className="card-luxury p-4 rounded-2xl">
          <span className="text-xs text-slate-400">Out of Stock</span>
          <div className="text-2xl font-extrabold text-rose-400 mt-2">
            {outOfStockItems.length} items
          </div>
          <span className="text-[11px] text-rose-400">Immediate reorder required</span>
        </div>
      </div>

      {/* Low Stock Warning Section if any */}
      {lowStockItems.length > 0 && (
        <div className="bg-amber-950/40 border border-amber-500/30 rounded-2xl p-4 space-y-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
            <h3 className="font-bold text-amber-300 text-sm">Critical Low Stock Warning</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 text-xs">
            {lowStockItems.map((p) => (
              <div key={p.id} className="bg-slate-900/90 border border-amber-500/20 rounded-xl p-2.5 flex items-center justify-between">
                <div>
                  <div className="font-semibold text-slate-100">{p.name}</div>
                  <div className="text-[10px] text-amber-400">Stock: {p.stock} (Min: {p.minStock})</div>
                </div>
                <button
                  onClick={() => addStock(p.id, 25, 'wh-1')}
                  className="px-2.5 py-1 bg-amber-500/20 hover:bg-amber-500 text-amber-300 hover:text-white rounded-lg text-[11px] font-bold transition flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" /> Reorder +25
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Inventory Table */}
      <div className="card-luxury rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <h3 className="font-bold text-white text-sm">All Inventory Stock Levels</h3>
          <select
            value={selectedWarehouse}
            onChange={(e) => setSelectedWarehouse(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-300 focus:outline-none"
          >
            <option value="all">All Warehouses</option>
            {warehouses.map((w) => (
              <option key={w.id} value={w.id}>{w.name}</option>
            ))}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-950/60 border-b border-slate-800 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-3 px-4">Item Name</th>
                <th className="py-3 px-4">SKU</th>
                <th className="py-3 px-4">Cost Val</th>
                <th className="py-3 px-4">Retail Val</th>
                <th className="py-3 px-4">Current Stock</th>
                <th className="py-3 px-4">Min Stock</th>
                <th className="py-3 px-4 text-right">Transfer / Adjust</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-slate-800/40 transition">
                  <td className="py-3 px-4 font-semibold text-slate-100">{p.name}</td>
                  <td className="py-3 px-4 font-mono text-slate-400">{p.sku}</td>
                  <td className="py-3 px-4 text-slate-300">{settings.currencySymbol}{(p.stock * p.purchasePrice).toFixed(2)}</td>
                  <td className="py-3 px-4 font-bold text-emerald-400">{settings.currencySymbol}{(p.stock * p.sellingPrice).toFixed(2)}</td>
                  <td className="py-3 px-4">
                    <span className={`font-extrabold ${p.stock <= p.minStock ? 'text-amber-400' : 'text-white'}`}>
                      {p.stock} {p.unit}s
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-400">{p.minStock} {p.unit}s</td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => setTransferModal({ productId: p.id, name: p.name })}
                      className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-medium transition inline-flex items-center gap-1"
                    >
                      <ArrowRightLeft className="w-3 h-3 text-blue-400" /> Transfer Stock
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* STOCK TRANSFER MODAL */}
      {transferModal && (
        <div className="fixed inset-0 z-[999] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl shadow-2xl p-5 space-y-4">
            <h3 className="font-bold text-white text-sm">Transfer Stock: {transferModal.name}</h3>

            <form onSubmit={handleTransferSubmit} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">From Warehouse</label>
                  <select
                    value={fromWh}
                    onChange={(e) => setFromWh(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-slate-200"
                  >
                    {warehouses.map((w) => (
                      <option key={w.id} value={w.id}>{w.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">To Warehouse / Store</label>
                  <select
                    value={toWh}
                    onChange={(e) => setToWh(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-slate-200"
                  >
                    {warehouses.map((w) => (
                      <option key={w.id} value={w.id}>{w.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Quantity to Transfer</label>
                <input
                  type="number"
                  value={transferQty}
                  onChange={(e) => setTransferQty(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-slate-100"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
                <button type="button" onClick={() => setTransferModal(null)} className="px-3 py-1.5 bg-slate-800 text-slate-300 rounded-xl">
                  Cancel
                </button>
                <button type="submit" className="px-4 py-1.5 bg-blue-600 text-white font-bold rounded-xl">
                  Confirm Transfer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
