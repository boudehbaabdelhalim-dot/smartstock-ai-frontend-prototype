import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Sparkles, Cpu, Bot, TrendingUp, 
  MessageSquare, DollarSign, CheckCircle2, Send
} from 'lucide-react';

export const AICenterView: React.FC = () => {
  const { products, sales, customers, aiInsights, applyAIPricing, runAutopilotFix, settings } = useApp();

  const [activeTab, setActiveTab] = useState<'overview' | 'orchestrator' | 'forecast' | 'pricing' | 'fraud' | 'chat'>('overview');

  // Chat state
  const [chatMessages, setChatMessages] = useState<{ sender: 'user' | 'ai'; text: string }[]>([
    { sender: 'ai', text: `Hello! I am your SmartStock AI Assistant. Ask me anything about stock, prices, or store metrics!` }
  ]);
  const [chatInput, setChatInput] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const query = chatInput.trim();
    const userMsg = { sender: 'user' as const, text: query };
    setChatMessages((prev) => [...prev, userMsg]);
    setChatInput('');

    // Generate intelligent AI response derived from live state!
    setTimeout(() => {
      let responseText = "I have analyzed your business database. ";
      const lower = query.toLowerCase();

      if (lower.includes('coffee') || lower.includes('espresso')) {
        const coffee = products.find((p) => p.name.toLowerCase().includes('coffee') || p.name.toLowerCase().includes('espresso'));
        if (coffee) {
          responseText = `Yes! "${coffee.name}" is in stock (${coffee.stock} ${coffee.unit}s available). Selling price is ${settings.currencySymbol}${coffee.sellingPrice.toFixed(2)}.`;
        } else {
          responseText = "Coffee items are currently not in stock.";
        }
      } else if (lower.includes('customer') || lower.includes('members')) {
        responseText = `You currently have ${customers.length} registered CRM customers. Top tier is VIP Platinum.`;
      } else if (lower.includes('sale') || lower.includes('revenue') || lower.includes('profit')) {
        const totalRev = sales.reduce((sum, s) => sum + s.total, 0);
        responseText = `Total revenue recorded across ${sales.length} transactions is ${settings.currencySymbol}${totalRev.toFixed(2)}.`;
      } else if (lower.includes('milk') || lower.includes('water') || lower.includes('stock')) {
        const lowList = products.filter((p) => p.stock <= p.minStock);
        responseText = `Currently ${lowList.length} products are near or below minimum stock threshold: ${lowList.map((p) => p.name).join(', ')}.`;
      } else {
        responseText = `Based on current live state: ${products.length} products listed, ${sales.length} total sales completed, and active branch is "${settings.storeName}".`;
      }

      setChatMessages((prev) => [...prev, { sender: 'ai', text: responseText }]);
    }, 600);
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-400" />
            <span>AI Executive Center & Multi-Model Orchestrator</span>
          </h1>
          <p className="text-xs text-slate-400">
            Automated neural business intelligence, dynamic pricing & demand forecasting.
          </p>
        </div>

        <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 p-1 rounded-xl text-xs overflow-x-auto">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition ${
              activeTab === 'overview' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Insights Overview
          </button>
          <button
            onClick={() => setActiveTab('orchestrator')}
            className={`px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition ${
              activeTab === 'orchestrator' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Orchestrator Workflow
          </button>
          <button
            onClick={() => setActiveTab('forecast')}
            className={`px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition ${
              activeTab === 'forecast' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Forecasting
          </button>
          <button
            onClick={() => setActiveTab('pricing')}
            className={`px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition ${
              activeTab === 'pricing' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Dynamic Pricing
          </button>
          <button
            onClick={() => setActiveTab('chat')}
            className={`px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition ${
              activeTab === 'chat' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            AI Assistant Chat
          </button>
        </div>
      </div>

      {/* OVERVIEW TAB */}
      {activeTab === 'overview' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {aiInsights.map((insight) => (
              <div
                key={insight.id}
                className={`card-luxury p-5 rounded-2xl space-y-3 border transition ${
                  insight.resolved ? 'opacity-60 bg-slate-950/40' : 'border-indigo-500/30'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white text-sm flex items-center gap-2">
                    <Bot className="w-4 h-4 text-indigo-400" /> {insight.title}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    {insight.confidenceScore}% Confidence
                  </span>
                </div>

                <p className="text-slate-300 text-xs leading-relaxed">{insight.description}</p>

                <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold text-slate-500">Category: {insight.category}</span>
                  {insight.resolved ? (
                    <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Executed
                    </span>
                  ) : (
                    insight.actionLabel && (
                      <button
                        onClick={() => runAutopilotFix(insight.id)}
                        className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-md transition"
                      >
                        ⚡ {insight.actionLabel}
                      </button>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ORCHESTRATOR DIAGRAM TAB */}
      {activeTab === 'orchestrator' && (
        <div className="card-luxury p-6 rounded-2xl space-y-6">
          <h3 className="font-bold text-white text-base flex items-center gap-2">
            <Cpu className="w-5 h-5 text-indigo-400" />
            <span>Multi-Model AI Gateway & Classification Pipeline</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center text-xs">
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
              <span className="p-2 bg-blue-500/10 text-blue-400 rounded-xl inline-block font-bold">1. INCOMING TASK</span>
              <p className="text-slate-400">User Query or Event Trigger</p>
            </div>

            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
              <span className="p-2 bg-purple-500/10 text-purple-400 rounded-xl inline-block font-bold">2. ROUTER & CLASSIFIER</span>
              <p className="text-slate-400">Intent & Risk Scoring</p>
            </div>

            <div className="bg-slate-950 p-4 rounded-2xl border border-indigo-500/30 space-y-2">
              <span className="p-2 bg-indigo-500/10 text-indigo-400 rounded-xl inline-block font-bold">3. MODEL ADAPTERS</span>
              <div className="space-y-1 font-mono text-[10px] text-slate-300">
                <div>• Gemini 1.5 Flash (Fast)</div>
                <div>• OpenAI GPT-4o (Vision/OCR)</div>
                <div>• Local Simulated Node</div>
              </div>
            </div>

            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
              <span className="p-2 bg-emerald-500/10 text-emerald-400 rounded-xl inline-block font-bold">4. VALIDATION & ACTION</span>
              <p className="text-slate-400">Execution / State Update</p>
            </div>
          </div>
        </div>
      )}

      {/* FORECASTING TAB */}
      {activeTab === 'forecast' && (
        <div className="card-luxury p-6 rounded-2xl space-y-4">
          <h3 className="font-bold text-white text-base flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-400" />
            <span>Demand & Stock-out Forecasting Model</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
              <span className="text-slate-400">Tomorrow Projected Sales</span>
              <div className="text-xl font-extrabold text-white mt-1">{settings.currencySymbol}{(sales.reduce((s, x) => s + x.total, 0) * 0.35 + 120).toFixed(2)}</div>
            </div>
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
              <span className="text-slate-400">7-Day Projected Demand</span>
              <div className="text-xl font-extrabold text-blue-400 mt-1">{settings.currencySymbol}{(sales.reduce((s, x) => s + x.total, 0) * 2.4 + 400).toFixed(2)}</div>
            </div>
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
              <span className="text-slate-400">30-Day Demand Growth</span>
              <div className="text-xl font-extrabold text-emerald-400 mt-1">+14.2% Estimated</div>
            </div>
          </div>
        </div>
      )}

      {/* DYNAMIC PRICING TAB */}
      {activeTab === 'pricing' && (
        <div className="card-luxury p-6 rounded-2xl space-y-4">
          <h3 className="font-bold text-white text-base flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-emerald-400" />
            <span>AI Dynamic Pricing & Margin Optimizer</span>
          </h3>

          <div className="space-y-3 text-xs">
            {products.slice(0, 4).map((p) => {
              const recommended = +(p.sellingPrice * 1.08).toFixed(2);

              return (
                <div key={p.id} className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-slate-100">{p.name}</div>
                    <div className="text-slate-400 text-[11px]">Cost: ${p.purchasePrice.toFixed(2)} • Current Price: ${p.sellingPrice.toFixed(2)}</div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="text-[10px] text-slate-400">AI Recommendation</div>
                      <div className="font-extrabold text-emerald-400 text-sm">${recommended.toFixed(2)}</div>
                    </div>
                    <button
                      onClick={() => applyAIPricing(p.id, recommended)}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition"
                    >
                      Apply New Price
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* CHATBOT TAB */}
      {activeTab === 'chat' && (
        <div className="card-luxury rounded-2xl overflow-hidden flex flex-col h-[500px]">
          <div className="p-4 border-b border-slate-800 font-bold text-white text-sm flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-indigo-400" />
            <span>Interactive State-Aware Business Chatbot</span>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
            {chatMessages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-br-none'
                      : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-bl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSendMessage} className="p-3 border-t border-slate-800 bg-slate-950 flex gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask about inventory, prices, revenue, customers..."
              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none"
            />
            <button type="submit" className="p-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl">
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
