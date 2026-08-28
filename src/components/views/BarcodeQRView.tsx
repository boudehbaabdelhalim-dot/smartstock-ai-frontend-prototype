import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Scan, QrCode, Printer, CheckCircle2 } from 'lucide-react';

export const BarcodeQRView: React.FC = () => {
  const { products, settings } = useApp();

  const [activeSubTab, setActiveSubTab] = useState<'scan' | 'barcode' | 'qr'>('barcode');
  const [selectedProdId, setSelectedProdId] = useState(products[0]?.id || '');
  const [scanInput, setScanInput] = useState('');
  const [scanResult, setScanResult] = useState<any | null>(null);

  const currentProd = products.find((p) => p.id === selectedProdId) || products[0];

  const handleScanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = products.find((p) => p.barcode === scanInput || p.sku.toLowerCase() === scanInput.toLowerCase());
    if (found) {
      setScanResult(found);
    } else {
      setScanResult('not_found');
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-white flex items-center gap-2">
            <Scan className="w-5 h-5 text-blue-400" />
            <span>Barcode & QR Code Management Studio</span>
          </h1>
          <p className="text-xs text-slate-400">
            Hardware barcode scanning simulation, batch QR generator & label printing.
          </p>
        </div>

        <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 p-1 rounded-xl text-xs">
          <button
            onClick={() => setActiveSubTab('scan')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition ${
              activeSubTab === 'scan' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Scanner Sim
          </button>
          <button
            onClick={() => setActiveSubTab('barcode')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition ${
              activeSubTab === 'barcode' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Generate Barcode
          </button>
          <button
            onClick={() => setActiveSubTab('qr')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition ${
              activeSubTab === 'qr' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Generate QR Code
          </button>
        </div>
      </div>

      {/* SCANNER TAB */}
      {activeSubTab === 'scan' && (
        <div className="card-luxury p-6 rounded-2xl space-y-4 max-w-xl mx-auto">
          <h3 className="font-bold text-white text-sm text-center">Hardware Barcode Scanner Tester</h3>

          <form onSubmit={handleScanSubmit} className="space-y-3">
            <input
              type="text"
              value={scanInput}
              onChange={(e) => setScanInput(e.target.value)}
              placeholder="Scan or type barcode (e.g. 61310001001)..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-100 font-mono text-center focus:outline-none focus:border-blue-500"
              autoFocus
            />
            <button type="submit" className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs">
              Simulate Hardware Laser Beam Scan
            </button>
          </form>

          {scanResult && scanResult !== 'not_found' && (
            <div className="bg-slate-950 p-4 rounded-xl border border-emerald-500/30 text-xs space-y-2 animate-in fade-in">
              <div className="flex items-center gap-2 text-emerald-400 font-bold">
                <CheckCircle2 className="w-4 h-4" /> Product Verified
              </div>
              <div className="font-semibold text-white text-sm">{scanResult.name}</div>
              <div className="text-slate-400">SKU: {scanResult.sku} • Stock: {scanResult.stock} • Price: ${scanResult.sellingPrice}</div>
            </div>
          )}

          {scanResult === 'not_found' && (
            <div className="bg-slate-950 p-4 rounded-xl border border-rose-500/30 text-xs text-rose-400 text-center">
              Barcode not recognized in active catalog.
            </div>
          )}
        </div>
      )}

      {/* GENERATE BARCODE TAB */}
      {activeSubTab === 'barcode' && (
        <div className="card-luxury p-6 rounded-2xl space-y-6 max-w-xl mx-auto text-center">
          <h3 className="font-bold text-white text-sm">Product Barcode Label Generator</h3>

          <div className="text-xs text-left space-y-1">
            <label className="block text-slate-400">Select Product:</label>
            <select
              value={selectedProdId}
              onChange={(e) => setSelectedProdId(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100"
            >
              {products.map((p) => (
                <option key={p.id} value={p.id}>{p.name} (Barcode: {p.barcode})</option>
              ))}
            </select>
          </div>

          {currentProd && (
            <div className="bg-white p-6 rounded-2xl text-black space-y-3 shadow-xl inline-block w-full max-w-sm">
              <div className="font-extrabold text-sm tracking-tight">{currentProd.name}</div>
              <div className="font-mono text-2xl font-extrabold tracking-widest py-3 border-y border-black">
                ||| || |||| | ||||| | ||
              </div>
              <div className="font-mono text-xs font-bold">{currentProd.barcode}</div>
              <div className="text-xs font-semibold text-slate-700">{settings.currencySymbol}{currentProd.sellingPrice.toFixed(2)}</div>
            </div>
          )}

          <button
            onClick={() => window.print()}
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-lg transition flex items-center gap-2 mx-auto"
          >
            <Printer className="w-4 h-4" /> Print Barcode Label
          </button>
        </div>
      )}

      {/* GENERATE QR TAB */}
      {activeSubTab === 'qr' && (
        <div className="card-luxury p-6 rounded-2xl space-y-6 max-w-xl mx-auto text-center">
          <h3 className="font-bold text-white text-sm">QR Code Identity Generator</h3>

          <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 inline-block space-y-3">
            <div className="bg-white p-4 rounded-xl inline-block shadow-lg">
              <QrCode className="w-32 h-32 text-black" />
            </div>
            <div className="text-xs text-slate-300 font-mono">
              STORE_NODE:{settings.activeBranchId} | PRODUCT:{currentProd?.sku}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
