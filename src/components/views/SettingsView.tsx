import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Settings as SettingsIcon, Save, RefreshCw, Database } from 'lucide-react';

export const SettingsView: React.FC = () => {
  const { settings, updateSettings, resetDemoData, generateRandomSale } = useApp();

  const [storeName, setStoreName] = useState(settings.storeName);
  const [currency, setCurrency] = useState(settings.currency);
  const [currencySymbol, setCurrencySymbol] = useState(settings.currencySymbol);
  const [taxRate, setTaxRate] = useState(settings.taxRate.toString());
  const [thankYouMsg, setThankYouMsg] = useState(settings.invoiceThankYouMessage);
  const [pointsRate, setPointsRate] = useState(settings.pointsRate.toString());

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      storeName,
      currency,
      currencySymbol,
      taxRate: parseFloat(taxRate) || 19,
      invoiceThankYouMessage: thankYouMsg,
      pointsRate: parseInt(pointsRate) || 10,
    });
  };

  return (
    <div className="space-y-6 pb-12">
      <div>
        <h1 className="text-xl font-extrabold text-white flex items-center gap-2">
          <SettingsIcon className="w-5 h-5 text-blue-400" />
          <span>Business & System Operating Preferences</span>
        </h1>
        <p className="text-xs text-slate-400">
          Changing parameters here instantly alters store branding, currency symbols & tax calculations across all views.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Settings Form */}
        <div className="lg:col-span-2 card-luxury p-6 rounded-2xl space-y-5">
          <h3 className="font-bold text-white text-base border-b border-slate-800 pb-3">Branding & Financial Parameters</h3>

          <form onSubmit={handleSaveSettings} className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-400 mb-1">Store / Business Name *</label>
              <input
                type="text"
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 font-bold focus:outline-none focus:border-blue-500"
                required
              />
              <span className="text-[10px] text-slate-500 mt-1 block">Updating store name updates app header & invoices immediately.</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-400 mb-1">Currency Code</label>
                <input
                  type="text"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  placeholder="USD or DZD or EUR"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 uppercase"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Currency Symbol *</label>
                <input
                  type="text"
                  value={currencySymbol}
                  onChange={(e) => setCurrencySymbol(e.target.value)}
                  placeholder="$ or DA or €"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 font-bold"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-400 mb-1">Default Sales Tax Rate (%)</label>
                <input
                  type="number"
                  value={taxRate}
                  onChange={(e) => setTaxRate(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Loyalty Points Earn Rate (1 pt per $X)</label>
                <input
                  type="number"
                  value={pointsRate}
                  onChange={(e) => setPointsRate(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-400 mb-1">Invoice Footer Thank-You Message</label>
              <textarea
                value={thankYouMsg}
                onChange={(e) => setThankYouMsg(e.target.value)}
                rows={2}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 resize-none"
              />
            </div>

            <div className="pt-3 border-t border-slate-800">
              <button
                type="submit"
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl transition shadow-lg shadow-blue-600/20 flex items-center gap-2"
              >
                <Save className="w-4 h-4" /> Save Business Preferences
              </button>
            </div>
          </form>
        </div>

        {/* Demo Data Management */}
        <div className="card-luxury p-6 rounded-2xl space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              <Database className="w-5 h-5 text-purple-400" />
              <span>Demo Prototype State Control</span>
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Reset the local state engine back to factory defaults or simulate live randomized sales events to test reactivity.
            </p>
          </div>

          <div className="space-y-3">
            <button
              onClick={generateRandomSale}
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-4 h-4" /> Simulate Random Sale Transaction
            </button>

            <button
              onClick={resetDemoData}
              className="w-full py-2.5 bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/30 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-4 h-4" /> Reset All Demo Prototype Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
