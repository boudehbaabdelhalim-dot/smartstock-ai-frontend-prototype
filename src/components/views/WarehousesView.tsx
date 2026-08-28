import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Building2, Layers, ArrowRightLeft, User } from 'lucide-react';

export const WarehousesView: React.FC = () => {
  const { warehouses, products, transferStock } = useApp();

  const [transferModal, setTransferModal] = useState<boolean>(false);
  const [selectedProd, setSelectedProd] = useState<string>(products[0]?.id || '');
  const [qty, setQty] = useState('15');
  const [fromWh, setFromWh] = useState('wh-1');
  const [toWh, setToWh] = useState('wh-2');

  const handleTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProd) return;
    transferStock(selectedProd, parseInt(qty) || 1, fromWh, toWh);
    setTransferModal(false);
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-white flex items-center gap-2">
            <Building2 className="w-5 h-5 text-blue-400" />
            <span>Warehouses & Logistic Depots</span>
          </h1>
          <p className="text-xs text-slate-400">
            Storage capacity management, stock distribution & logistics nodes.
          </p>
        </div>

        <button
          onClick={() => setTransferModal(true)}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl transition shadow-lg shadow-blue-600/20 flex items-center gap-2 self-start sm:self-auto"
        >
          <ArrowRightLeft className="w-4 h-4" />
          <span>Inter-Warehouse Transfer</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {warehouses.map((wh) => {
          const whProducts = products.filter((p) => p.warehouseId === wh.id);
          const totalUnits = whProducts.reduce((sum, p) => sum + p.stock, 0);
          const capacityPct = Math.min(100, Math.round((totalUnits / wh.capacityUnits) * 100));

          return (
            <div key={wh.id} className="card-luxury p-5 rounded-2xl space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-white text-base">{wh.name}</h3>
                  <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                    <User className="w-3.5 h-3.5 text-blue-400" /> Manager: {wh.manager}
                  </p>
                </div>
                <span className="p-2 bg-blue-500/10 text-blue-400 rounded-xl">
                  <Building2 className="w-5 h-5" />
                </span>
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-400">
                  <span>Storage Utilization</span>
                  <span className="font-bold text-slate-200">{capacityPct}% ({totalUnits} / {wh.capacityUnits} units)</span>
                </div>
                <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                  <div 
                    className={`h-full transition-all duration-500 ${
                      capacityPct > 85 ? 'bg-amber-500' : 'bg-blue-500'
                    }`}
                    style={{ width: `${capacityPct}%` }}
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 text-slate-300">
                  <Layers className="w-4 h-4 text-emerald-400" />
                  <span>{whProducts.length} Product SKUs</span>
                </div>
                <button
                  onClick={() => setTransferModal(true)}
                  className="text-xs text-blue-400 hover:underline"
                >
                  Dispatch
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* TRANSFER MODAL */}
      {transferModal && (
        <div className="fixed inset-0 z-[999] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl shadow-2xl p-6 space-y-4">
            <h3 className="font-bold text-white text-base">Inter-Warehouse Stock Dispatch</h3>

            <form onSubmit={handleTransfer} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Select Product to Transfer</label>
                <select
                  value={selectedProd}
                  onChange={(e) => setSelectedProd(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100"
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} (Stock: {p.stock} {p.unit}s)
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">Source Depot</label>
                  <select
                    value={fromWh}
                    onChange={(e) => setFromWh(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100"
                  >
                    {warehouses.map((w) => (
                      <option key={w.id} value={w.id}>{w.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Destination</label>
                  <select
                    value={toWh}
                    onChange={(e) => setToWh(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100"
                  >
                    {warehouses.map((w) => (
                      <option key={w.id} value={w.id}>{w.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Transfer Units</label>
                <input
                  type="number"
                  value={qty}
                  onChange={(e) => setQty(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 font-bold"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
                <button type="button" onClick={() => setTransferModal(false)} className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl">
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2 bg-blue-600 text-white font-bold rounded-xl">
                  Transfer Units
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
