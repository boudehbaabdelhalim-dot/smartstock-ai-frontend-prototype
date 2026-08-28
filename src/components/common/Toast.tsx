import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, AlertTriangle, AlertCircle, Info, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-[9999] flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        let icon = <Info className="w-5 h-5 text-blue-400 shrink-0" />;
        let borderColor = 'border-blue-500/30';
        let bgGradient = 'from-blue-950/90 to-slate-900/90';

        if (toast.type === 'success') {
          icon = <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />;
          borderColor = 'border-emerald-500/30';
          bgGradient = 'from-emerald-950/90 to-slate-900/90';
        } else if (toast.type === 'warning') {
          icon = <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />;
          borderColor = 'border-amber-500/30';
          bgGradient = 'from-amber-950/90 to-slate-900/90';
        } else if (toast.type === 'error') {
          icon = <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />;
          borderColor = 'border-rose-500/30';
          bgGradient = 'from-rose-950/90 to-slate-900/90';
        }

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto bg-gradient-to-r ${bgGradient} backdrop-blur-md border ${borderColor} rounded-xl p-3.5 shadow-2xl flex items-start justify-between gap-3 animate-in fade-in slide-in-from-bottom-3 duration-200`}
          >
            <div className="flex items-start gap-3">
              {icon}
              <div>
                <h4 className="text-xs font-semibold text-white tracking-wide">{toast.title}</h4>
                <p className="text-xs text-slate-300 mt-0.5 leading-snug">{toast.message}</p>
              </div>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
