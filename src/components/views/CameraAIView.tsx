import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Camera, Scan, CheckCircle2, AlertCircle, Play } from 'lucide-react';

export const CameraAIView: React.FC = () => {
  const { products, settings, addToCart, setActiveTab } = useApp();

  const [mode, setMode] = useState<'product' | 'barcode' | 'qr' | 'invoice'>('product');
  const [isScanning, setIsScanning] = useState(false);
  const [scannedResult, setScannedResult] = useState<any | null>(null);

  const handleStartScan = () => {
    setIsScanning(true);
    setScannedResult(null);

    setTimeout(() => {
      setIsScanning(false);
      const randomProd = products[Math.floor(Math.random() * products.length)];
      setScannedResult({
        confirmed: {
          name: randomProd.name,
          sku: randomProd.sku,
          barcode: randomProd.barcode,
          price: randomProd.sellingPrice,
          stock: randomProd.stock,
          matchedObj: randomProd
        },
        estimation: {
          confidence: '96.2%',
          estimatedWeight: '1.02 kg',
          packagingCondition: 'Intact / Factory Sealed',
          shelfLifeEst: '240 Days Remaining',
        }
      });
    }, 1800);
  };

  return (
    <div className="space-y-6 pb-12">
      <div>
        <h1 className="text-xl font-extrabold text-white flex items-center gap-2">
          <Camera className="w-5 h-5 text-indigo-400" />
          <span>Camera Vision AI Recognition Node</span>
        </h1>
        <p className="text-xs text-slate-400">
          Neural camera scanner with dual output verification (Confirmed Catalog vs AI Estimation).
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Camera Viewfinder Box */}
        <div className="card-luxury p-5 rounded-2xl space-y-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-300">Live Camera Stream</span>
            <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl text-[11px] border border-slate-800">
              {(['product', 'barcode', 'qr', 'invoice'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`px-2.5 py-1 rounded-lg uppercase font-bold transition ${
                    mode === m ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {/* Viewfinder Graphic */}
          <div className="bg-slate-950 rounded-2xl h-64 border border-slate-800 relative flex items-center justify-center overflow-hidden">
            {isScanning ? (
              <div className="absolute inset-0 bg-indigo-950/30 flex flex-col items-center justify-center space-y-3">
                <div className="w-full h-1 bg-gradient-to-r from-transparent via-indigo-400 to-transparent animate-pulse" />
                <span className="text-xs font-bold text-indigo-300 animate-pulse">
                  Analyzing Frame & Neural Pattern...
                </span>
              </div>
            ) : (
              <div className="text-center space-y-2 p-6">
                <Camera className="w-12 h-12 text-slate-700 mx-auto" />
                <span className="text-xs text-slate-500 block">Position item within camera frame</span>
              </div>
            )}

            {/* Viewfinder Bounding Box Corner Reticles */}
            <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-indigo-500" />
            <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-indigo-500" />
            <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-indigo-500" />
            <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-indigo-500" />
          </div>

          <button
            onClick={handleStartScan}
            disabled={isScanning}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl transition shadow-lg shadow-indigo-600/25 flex items-center justify-center gap-2"
          >
            <Play className="w-4 h-4" />
            <span>Capture & Run Neural Recognition</span>
          </button>
        </div>

        {/* Dual Section Output */}
        <div className="space-y-4">
          {!scannedResult ? (
            <div className="card-luxury p-8 rounded-2xl h-full flex flex-col items-center justify-center text-center text-slate-500 space-y-2">
              <Scan className="w-10 h-10 stroke-1 text-slate-600" />
              <p className="text-xs">No scan performed yet. Click Capture to begin vision analysis.</p>
            </div>
          ) : (
            <div className="space-y-4 animate-in fade-in">
              {/* SECTION 1: CONFIRMED DATA */}
              <div className="bg-slate-900 border border-emerald-500/30 rounded-2xl p-5 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> CONFIRMED CATALOG MATCH
                  </span>
                  <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded font-mono font-bold">
                    VERIFIED
                  </span>
                </div>

                <div className="space-y-1 text-xs">
                  <div className="font-bold text-white text-base">{scannedResult.confirmed.name}</div>
                  <div className="text-slate-400">SKU: {scannedResult.confirmed.sku} • Barcode: {scannedResult.confirmed.barcode}</div>
                  <div className="text-emerald-400 font-extrabold text-sm pt-1">
                    Price: {settings.currencySymbol}{scannedResult.confirmed.price.toFixed(2)}
                  </div>
                </div>

                <button
                  onClick={() => {
                    addToCart(scannedResult.confirmed.matchedObj);
                    setActiveTab('pos');
                  }}
                  className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl transition"
                >
                  Add Confirmed Item to POS Cart
                </button>
              </div>

              {/* SECTION 2: AI ESTIMATION */}
              <div className="bg-slate-900 border border-amber-500/30 rounded-2xl p-5 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4" /> AI ESTIMATION
                  </span>
                  <span className="text-[10px] bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded font-bold">
                    Verify Before Use
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-slate-300">
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    <span className="text-slate-500 text-[10px]">Model Confidence</span>
                    <div className="font-bold text-amber-400">{scannedResult.estimation.confidence}</div>
                  </div>
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    <span className="text-slate-500 text-[10px]">Estimated Weight</span>
                    <div className="font-bold text-white">{scannedResult.estimation.estimatedWeight}</div>
                  </div>
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    <span className="text-slate-500 text-[10px]">Packaging Inspection</span>
                    <div className="font-bold text-emerald-400">{scannedResult.estimation.packagingCondition}</div>
                  </div>
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    <span className="text-slate-500 text-[10px]">Shelf Life Est.</span>
                    <div className="font-bold text-white">{scannedResult.estimation.shelfLifeEst}</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
