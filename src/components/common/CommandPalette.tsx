import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { getTranslation } from '../../utils/i18n';
import { 
  Search, Package, Users, Truck, FileText, LayoutDashboard, 
  ShoppingCart, Sparkles, Layers, DollarSign, Settings as SettingsIcon, X, ArrowRight
} from 'lucide-react';
import { NavigationTab } from '../../types';

export const CommandPalette: React.FC = () => {
  const { 
    isCommandPaletteOpen, setIsCommandPaletteOpen, 
    products, customers, suppliers, sales, 
    setActiveTab, language, settings 
  } = useApp();

  const [query, setQuery] = useState('');

  // Keyboard listener for Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(!isCommandPaletteOpen);
      } else if (e.key === 'Escape' && isCommandPaletteOpen) {
        setIsCommandPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCommandPaletteOpen, setIsCommandPaletteOpen]);

  if (!isCommandPaletteOpen) return null;

  const handleNavigate = (tab: NavigationTab) => {
    setActiveTab(tab);
    setIsCommandPaletteOpen(false);
    setQuery('');
  };

  const lowerQuery = query.toLowerCase().trim();

  // Search Results
  const matchingPages = [
    { name: getTranslation(language, 'dashboard'), tab: 'dashboard' as NavigationTab, icon: LayoutDashboard },
    { name: getTranslation(language, 'pos'), tab: 'pos' as NavigationTab, icon: ShoppingCart },
    { name: getTranslation(language, 'products'), tab: 'products' as NavigationTab, icon: Package },
    { name: getTranslation(language, 'inventory'), tab: 'inventory' as NavigationTab, icon: Layers },
    { name: getTranslation(language, 'customers'), tab: 'customers' as NavigationTab, icon: Users },
    { name: getTranslation(language, 'suppliers'), tab: 'suppliers' as NavigationTab, icon: Truck },
    { name: getTranslation(language, 'invoices'), tab: 'invoices' as NavigationTab, icon: FileText },
    { name: getTranslation(language, 'accounting'), tab: 'accounting' as NavigationTab, icon: DollarSign },
    { name: getTranslation(language, 'aiCenter'), tab: 'ai-center' as NavigationTab, icon: Sparkles },
    { name: getTranslation(language, 'settings'), tab: 'settings' as NavigationTab, icon: SettingsIcon },
  ].filter((p) => p.name.toLowerCase().includes(lowerQuery));

  const matchingProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.sku.toLowerCase().includes(lowerQuery) ||
      p.barcode.includes(lowerQuery)
  ).slice(0, 4);

  const matchingCustomers = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(lowerQuery) ||
      c.phone.includes(lowerQuery) ||
      c.email.toLowerCase().includes(lowerQuery)
  ).slice(0, 3);

  const matchingSuppliers = suppliers.filter(
    (s) =>
      s.name.toLowerCase().includes(lowerQuery) ||
      s.contactPerson.toLowerCase().includes(lowerQuery)
  ).slice(0, 3);

  const matchingInvoices = sales.filter(
    (s) =>
      s.invoiceNumber.toLowerCase().includes(lowerQuery) ||
      (s.customerName && s.customerName.toLowerCase().includes(lowerQuery))
  ).slice(0, 3);

  return (
    <div className="fixed inset-0 z-[999] bg-black/60 backdrop-blur-sm flex items-start justify-center pt-20 px-4 animate-in fade-in duration-150">
      <div 
        className="bg-slate-900/95 border border-slate-700/60 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-800 gap-3">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={getTranslation(language, 'searchPlaceholder')}
            className="w-full bg-transparent text-slate-100 placeholder-slate-500 text-sm focus:outline-none"
            autoFocus
          />
          <button
            onClick={() => setIsCommandPaletteOpen(false)}
            className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Command Results Container */}
        <div className="overflow-y-auto p-3 space-y-4 text-xs">
          {/* Module Pages */}
          {matchingPages.length > 0 && (
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 px-3 py-1">
                Navigation & Modules
              </div>
              <div className="space-y-1 mt-1">
                {matchingPages.map((page) => {
                  const Icon = page.icon;
                  return (
                    <button
                      key={page.tab}
                      onClick={() => handleNavigate(page.tab)}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/80 transition group"
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 text-blue-400" />
                        <span className="font-medium text-sm">{page.name}</span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition text-blue-400" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Products Search */}
          {matchingProducts.length > 0 && (
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 px-3 py-1">
                Products
              </div>
              <div className="space-y-1 mt-1">
                {matchingProducts.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => handleNavigate('products')}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/80 transition"
                  >
                    <div className="flex items-center gap-2.5">
                      <Package className="w-4 h-4 text-emerald-400" />
                      <div className="text-left">
                        <div className="font-medium text-slate-200">{p.name}</div>
                        <div className="text-[11px] text-slate-500">SKU: {p.sku} • Stock: {p.stock}</div>
                      </div>
                    </div>
                    <div className="text-emerald-400 font-semibold text-xs">
                      {settings.currencySymbol}{p.sellingPrice.toFixed(2)}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Customers */}
          {matchingCustomers.length > 0 && (
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 px-3 py-1">
                Customers
              </div>
              <div className="space-y-1 mt-1">
                {matchingCustomers.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => handleNavigate('customers')}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/80 transition"
                  >
                    <div className="flex items-center gap-2.5">
                      <Users className="w-4 h-4 text-purple-400" />
                      <div className="text-left">
                        <div className="font-medium text-slate-200">{c.name}</div>
                        <div className="text-[11px] text-slate-500">{c.phone} • {c.loyaltyTier}</div>
                      </div>
                    </div>
                    <div className="text-slate-400 text-[11px]">
                      {settings.currencySymbol}{c.totalSpent.toFixed(2)} spent
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Suppliers */}
          {matchingSuppliers.length > 0 && (
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 px-3 py-1">
                Suppliers
              </div>
              <div className="space-y-1 mt-1">
                {matchingSuppliers.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => handleNavigate('suppliers')}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/80 transition"
                  >
                    <div className="flex items-center gap-2.5">
                      <Truck className="w-4 h-4 text-amber-400" />
                      <div className="text-left">
                        <div className="font-medium text-slate-200">{s.name}</div>
                        <div className="text-[11px] text-slate-500">{s.contactPerson} • {s.phone}</div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Invoices */}
          {matchingInvoices.length > 0 && (
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 px-3 py-1">
                Invoices & Sales
              </div>
              <div className="space-y-1 mt-1">
                {matchingInvoices.map((inv) => (
                  <button
                    key={inv.id}
                    onClick={() => handleNavigate('invoices')}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/80 transition"
                  >
                    <div className="flex items-center gap-2.5">
                      <FileText className="w-4 h-4 text-cyan-400" />
                      <div className="text-left">
                        <div className="font-medium text-slate-200">{inv.invoiceNumber}</div>
                        <div className="text-[11px] text-slate-500">{inv.customerName} • {inv.timestamp}</div>
                      </div>
                    </div>
                    <div className="text-cyan-400 font-medium">
                      {settings.currencySymbol}{inv.total.toFixed(2)}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchingPages.length === 0 && matchingProducts.length === 0 && matchingCustomers.length === 0 && matchingSuppliers.length === 0 && matchingInvoices.length === 0 && (
            <div className="py-8 text-center text-slate-500">
              No matching records or pages found for "{query}"
            </div>
          )}
        </div>

        {/* Footer shortcuts helper */}
        <div className="px-4 py-2.5 bg-slate-950/60 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
          <span>Tip: Type <code className="bg-slate-800 px-1.5 py-0.5 rounded text-blue-400 font-mono">invoice</code> or product name</span>
          <div className="flex items-center gap-2">
            <span className="bg-slate-800 px-1.5 py-0.5 rounded text-slate-300">ESC to close</span>
          </div>
        </div>
      </div>
    </div>
  );
};
