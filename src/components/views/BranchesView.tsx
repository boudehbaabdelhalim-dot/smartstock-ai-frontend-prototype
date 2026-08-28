import React from 'react';
import { useApp } from '../../context/AppContext';
import { GitBranch, MapPin, Phone, User, CheckCircle2 } from 'lucide-react';

export const BranchesView: React.FC = () => {
  const { branches, settings, updateSettings, sales } = useApp();

  const handleSelectActiveBranch = (branchId: string) => {
    updateSettings({ activeBranchId: branchId });
  };

  return (
    <div className="space-y-6 pb-12">
      <div>
        <h1 className="text-xl font-extrabold text-white flex items-center gap-2">
          <GitBranch className="w-5 h-5 text-blue-400" />
          <span>Multi-Branch Corporate Management</span>
        </h1>
        <p className="text-xs text-slate-400">
          Centralized monitoring and active branch operational context.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {branches.map((b) => {
          const isActive = settings.activeBranchId === b.id;
          const branchSales = sales.filter((s) => s.branchId === b.id);
          const branchRev = branchSales.reduce((sum, s) => sum + s.total, 0);

          return (
            <div
              key={b.id}
              className={`card-luxury p-5 rounded-2xl space-y-4 border transition ${
                isActive ? 'border-blue-500 bg-blue-950/20' : ''
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-white text-base">{b.name}</h3>
                  <div className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-rose-400" /> {b.location}
                  </div>
                </div>
                {isActive && (
                  <span className="p-1.5 bg-blue-500/20 text-blue-400 rounded-xl flex items-center gap-1 text-[10px] font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" /> ACTIVE
                  </span>
                )}
              </div>

              <div className="space-y-1.5 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <User className="w-3.5 h-3.5 text-slate-400" /> Manager: {b.managerName}
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-slate-400" /> {b.phone}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 space-y-1 text-xs">
                <div className="flex justify-between text-slate-400">
                  <span>Tracked Branch Sales:</span>
                  <span className="font-bold text-emerald-400">{settings.currencySymbol}{branchRev.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Target Goal:</span>
                  <span className="font-semibold text-slate-200">{settings.currencySymbol}{b.monthlyRevenueTarget.toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={() => handleSelectActiveBranch(b.id)}
                disabled={isActive}
                className={`w-full py-2 text-xs font-bold rounded-xl transition ${
                  isActive
                    ? 'bg-slate-800 text-slate-400 cursor-default'
                    : 'bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-600/20'
                }`}
              >
                {isActive ? 'Currently Active Terminal Branch' : 'Switch Terminal to This Branch'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
