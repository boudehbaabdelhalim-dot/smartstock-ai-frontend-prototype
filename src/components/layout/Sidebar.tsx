import React from 'react';
import { useApp } from '../../context/AppContext';
import { getTranslation } from '../../utils/i18n';
import { NavigationTab } from '../../types';
import { 
  LayoutDashboard, ShoppingCart, Package, Layers, Building2, 
  ShoppingBag, Truck, Users, Award, FileText, RefreshCw, 
  DollarSign, BarChart3, FileSpreadsheet, UserCheck, GitBranch, 
  Sparkles, Bot, Scan, Camera, FileCode, Smartphone, Settings,
  ChevronLeft, ChevronRight, Cpu
} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (c: boolean) => void;
  mobileOpen: boolean;
  setMobileOpen: (m: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ collapsed, setCollapsed, mobileOpen, setMobileOpen }) => {
  const { activeTab, setActiveTab, language, lowStockCount, aiInsights, posCart } = useApp();

  const unreadAiCount = aiInsights.filter((i) => !i.resolved).length;

  const navGroups: {
    groupTitle: string;
    items: {
      id: NavigationTab;
      labelKey: string;
      icon: React.ElementType;
      badge?: number | string;
      badgeColor?: string;
    }[];
  }[] = [
    {
      groupTitle: 'Core',
      items: [
        { id: 'dashboard', labelKey: 'dashboard', icon: LayoutDashboard },
        { id: 'pos', labelKey: 'pos', icon: ShoppingCart, badge: posCart.length > 0 ? posCart.length : undefined, badgeColor: 'bg-emerald-500' },
      ],
    },
    {
      groupTitle: 'Catalog & Inventory',
      items: [
        { id: 'products', labelKey: 'products', icon: Package },
        { id: 'inventory', labelKey: 'inventory', icon: Layers, badge: lowStockCount > 0 ? lowStockCount : undefined, badgeColor: 'bg-amber-500' },
        { id: 'warehouses', labelKey: 'warehouses', icon: Building2 },
      ],
    },
    {
      groupTitle: 'Supply Chain',
      items: [
        { id: 'purchases', labelKey: 'purchases', icon: ShoppingBag },
        { id: 'suppliers', labelKey: 'suppliers', icon: Truck },
      ],
    },
    {
      groupTitle: 'CRM & Sales',
      items: [
        { id: 'customers', labelKey: 'customers', icon: Users },
        { id: 'loyalty', labelKey: 'loyalty', icon: Award },
        { id: 'invoices', labelKey: 'invoices', icon: FileText },
        { id: 'returns', labelKey: 'returns', icon: RefreshCw },
      ],
    },
    {
      groupTitle: 'Finance & Analytics',
      items: [
        { id: 'accounting', labelKey: 'accounting', icon: DollarSign },
        { id: 'analytics', labelKey: 'analytics', icon: BarChart3 },
        { id: 'reports', labelKey: 'reports', icon: FileSpreadsheet },
      ],
    },
    {
      groupTitle: 'Organization',
      items: [
        { id: 'employees', labelKey: 'employees', icon: UserCheck },
        { id: 'branches', labelKey: 'branches', icon: GitBranch },
      ],
    },
    {
      groupTitle: 'AI Ecosystem',
      items: [
        { id: 'ai-center', labelKey: 'aiCenter', icon: Sparkles, badge: unreadAiCount > 0 ? unreadAiCount : undefined, badgeColor: 'bg-blue-500' },
        { id: 'ai-autopilot', labelKey: 'aiAutopilot', icon: Bot },
      ],
    },
    {
      groupTitle: 'Tools & Omni',
      items: [
        { id: 'barcode', labelKey: 'barcode', icon: Scan },
        { id: 'camera', labelKey: 'camera', icon: Camera },
        { id: 'ocr', labelKey: 'ocr', icon: FileCode },
        { id: 'customer-portal', labelKey: 'customerPortal', icon: Smartphone },
        { id: 'settings', labelKey: 'settings', icon: Settings },
      ],
    },
  ];

  const handleSelectTab = (tab: NavigationTab) => {
    setActiveTab(tab);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div 
          onClick={() => setMobileOpen(false)} 
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed md:sticky top-0 z-50 h-screen bg-[#0d131f] border-r border-slate-800/80 transition-all duration-300 ease-in-out flex flex-col justify-between shrink-0 ${
          collapsed ? 'w-20' : 'w-64'
        } ${mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
      >
        {/* Logo Header */}
        <div className="h-16 px-4 flex items-center justify-between border-b border-slate-800/80 shrink-0">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 shrink-0">
              <Cpu className="w-5 h-5 animate-pulse-subtle" />
            </div>
            {!collapsed && (
              <div className="leading-tight">
                <span className="font-bold text-white text-base tracking-wide flex items-center gap-1">
                  SMARTSTOCK <span className="text-blue-400 text-xs px-1.5 py-0.5 rounded bg-blue-500/10 border border-blue-500/20 font-mono">AI</span>
                </span>
                <span className="text-[10px] text-slate-400 uppercase tracking-widest block font-medium">Business OS</span>
              </div>
            )}
          </div>
          
          {/* Collapse desktop button */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden md:flex p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation List */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
          {navGroups.map((group) => (
            <div key={group.groupTitle}>
              {!collapsed && (
                <div className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                  {group.groupTitle}
                </div>
              )}
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  const label = getTranslation(language, item.labelKey);

                  return (
                    <button
                      key={item.id}
                      onClick={() => handleSelectTab(item.id)}
                      title={collapsed ? label : undefined}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition group relative ${
                        isActive
                          ? 'bg-blue-600/15 text-blue-400 border border-blue-500/30 shadow-sm'
                          : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                      }`}
                    >
                      <Icon className={`w-4 h-4 shrink-0 transition ${isActive ? 'text-blue-400 scale-110' : 'text-slate-400 group-hover:text-slate-200'}`} />
                      
                      {!collapsed && (
                        <span className="truncate flex-1 text-left">{label}</span>
                      )}

                      {/* Badge if available */}
                      {item.badge !== undefined && (
                        <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold text-white ${item.badgeColor || 'bg-blue-600'} ${collapsed ? 'absolute -top-1 -right-1 text-[9px]' : ''}`}>
                          {item.badge}
                        </span>
                      )}

                      {/* Active indicator bar */}
                      {isActive && !collapsed && (
                        <div className="w-1.5 h-4 bg-blue-500 rounded-full shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Footer info card */}
        {!collapsed && (
          <div className="p-3 border-t border-slate-800/80 bg-slate-950/40 shrink-0">
            <div className="flex items-center gap-2.5 px-2 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <div className="flex-1 text-[11px] text-slate-300 truncate">
                <span className="font-semibold block">v4.2.0 Prototype</span>
                <span className="text-[10px] text-slate-400">Zero Server Connected</span>
              </div>
            </div>
          </div>
        )}
      </aside>
    </>
  );
};
