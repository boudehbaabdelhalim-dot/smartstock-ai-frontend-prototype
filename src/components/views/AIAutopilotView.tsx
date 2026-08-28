import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Bot, Play, CheckCircle2, RefreshCw } from 'lucide-react';

export const AIAutopilotView: React.FC = () => {
  const { aiInsights, runAutopilotFix, addToast } = useApp();

  const [isScanning, setIsScanning] = useState(false);

  const handleRunDiagnostic = () => {
    setIsScanning(true);
    addToast('Autopilot Running...', 'Scanning inventory velocity & margin telemetry...', 'info');
    setTimeout(() => {
      setIsScanning(false);
      addToast('Diagnostic Complete', '4 action items identified for optimal performance.', 'success');
    }, 1500);
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-white flex items-center gap-2">
            <Bot className="w-5 h-5 text-indigo-400" />
            <span>AI Autopilot Executive Diagnostics</span>
          </h1>
          <p className="text-xs text-slate-400">
            Autonomous decision engine that monitors store state & executes 1-click optimizations.
          </p>
        </div>

        <button
          onClick={handleRunDiagnostic}
          disabled={isScanning}
          className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs rounded-xl transition shadow-lg shadow-indigo-600/25 flex items-center gap-2 self-start sm:self-auto"
        >
          {isScanning ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Analyzing Store Telemetry...</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4" />
              <span>Run System Diagnostic</span>
            </>
          )}
        </button>
      </div>

      {/* Recommendations Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {aiInsights.map((insight) => (
          <div
            key={insight.id}
            className={`card-luxury p-5 rounded-2xl space-y-4 border transition ${
              insight.resolved ? 'opacity-60 bg-slate-950/40 border-slate-800' : 'border-indigo-500/30'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-white text-sm">{insight.title}</span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                {insight.confidenceScore}% Confidence
              </span>
            </div>

            <p className="text-slate-300 text-xs leading-relaxed">{insight.description}</p>

            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
              <span className="text-[10px] text-slate-500 uppercase font-mono font-bold">Category: {insight.category}</span>
              {insight.resolved ? (
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> Resolved & Executed
                </span>
              ) : (
                insight.actionLabel && (
                  <button
                    onClick={() => runAutopilotFix(insight.id)}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl transition shadow-md shadow-indigo-600/20"
                  >
                    ⚡ Execute: {insight.actionLabel}
                  </button>
                )
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
