import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { getTranslation } from '../../utils/i18n';
import { 
  Search, Plus, Bell, Sparkles, Globe, Sun, Moon, 
  Wifi, WifiOff, Menu, ChevronDown, Check, Trash2, 
  User, ShieldCheck, Building2
} from 'lucide-react';
import { Language } from '../../types';

interface TopBarProps {
  setMobileOpen: (m: boolean) => void;
}

export const TopBar: React.FC<TopBarProps> = ({ setMobileOpen }) => {
  const { 
    setIsCommandPaletteOpen, setIsQuickAddOpen, 
    language, setLanguage, theme, setTheme, 
    notifications, markNotificationRead, clearAllNotifications,
    branches, settings, updateSettings, toggleOfflineMode,
    setActiveTab
  } = useApp();

  const [notifOpen, setNotifOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [branchOpen, setBranchOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);

  const unreadNotifs = notifications.filter((n) => !n.read);

  const currentBranchObj = branches.find((b) => b.id === settings.activeBranchId) || branches[0];

  const handleLanguageSelect = (lang: Language) => {
    setLanguage(lang);
    setLangOpen(false);
  };

  const handleBranchSelect = (branchId: string) => {
    updateSettings({ activeBranchId: branchId });
    setBranchOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 h-16 bg-[#0d131f]/90 backdrop-blur-md border-b border-slate-800/80 px-4 flex items-center justify-between gap-4">
      {/* Left side: Mobile button + Search input trigger */}
      <div className="flex items-center gap-3 flex-1 max-w-xl">
        <button
          onClick={() => setMobileOpen(true)}
          className="md:hidden p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800/60"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Global Command Search Input Trigger */}
        <button
          onClick={() => setIsCommandPaletteOpen(true)}
          className="flex-1 flex items-center gap-3 px-3.5 py-2 bg-slate-900/80 hover:bg-slate-900 border border-slate-700/60 hover:border-slate-600 rounded-xl text-slate-400 text-xs transition shadow-inner group"
        >
          <Search className="w-4 h-4 text-slate-400 group-hover:text-blue-400 transition" />
          <span className="flex-1 text-left truncate">{getTranslation(language, 'searchPlaceholder')}</span>
          <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono bg-slate-800 text-slate-300 rounded border border-slate-700">
            Ctrl K
          </kbd>
        </button>
      </div>

      {/* Right side: Quick Add, AI, Branch, Offline, Notifications, Language, Theme, User */}
      <div className="flex items-center gap-2">
        {/* Interactive Demo Badge */}
        <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-[11px] font-semibold text-blue-400">
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
          <span>{getTranslation(language, 'demoMode')}</span>
        </div>

        {/* Offline Mode Toggle Simulation */}
        <button
          onClick={toggleOfflineMode}
          title={settings.offlineMode ? 'Switch to Online Mode' : 'Simulate Offline Mode'}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-medium transition ${
            settings.offlineMode
              ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
              : 'bg-slate-900/80 border-slate-800 text-emerald-400 hover:bg-slate-800'
          }`}
        >
          {settings.offlineMode ? (
            <>
              <WifiOff className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{getTranslation(language, 'offline')}</span>
            </>
          ) : (
            <>
              <Wifi className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{getTranslation(language, 'online')}</span>
            </>
          )}
        </button>

        {/* Branch Switcher Dropdown */}
        <div className="relative">
          <button
            onClick={() => setBranchOpen(!branchOpen)}
            className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-slate-900/80 hover:bg-slate-800 border border-slate-800 rounded-xl text-xs text-slate-200 transition"
          >
            <Building2 className="w-3.5 h-3.5 text-blue-400" />
            <span className="truncate max-w-[110px] font-medium">{currentBranchObj.name.split('-')[0]}</span>
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </button>

          {branchOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-1.5 z-50 animate-in fade-in duration-100 text-xs">
              <div className="px-2.5 py-1.5 font-semibold text-slate-400 uppercase tracking-wider text-[10px]">
                Active Business Branch
              </div>
              {branches.map((branch) => (
                <button
                  key={branch.id}
                  onClick={() => handleBranchSelect(branch.id)}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-left transition ${
                    settings.activeBranchId === branch.id
                      ? 'bg-blue-600/20 text-blue-400 font-semibold'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <span className="truncate">{branch.name}</span>
                  {settings.activeBranchId === branch.id && <Check className="w-3.5 h-3.5 text-blue-400" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Global Quick Add (+) Button */}
        <button
          onClick={() => setIsQuickAddOpen(true)}
          className="p-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold transition shadow-lg shadow-blue-600/20 flex items-center justify-center gap-1"
          title={getTranslation(language, 'quickAdd')}
        >
          <Plus className="w-4 h-4" />
        </button>

        {/* AI Assistant Quick Trigger */}
        <button
          onClick={() => setActiveTab('ai-center')}
          className="p-2 bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/30 text-indigo-300 rounded-xl transition flex items-center justify-center"
          title={getTranslation(language, 'aiAssistant')}
        >
          <Sparkles className="w-4 h-4" />
        </button>

        {/* Notifications Dropdown */}
        <div className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="p-2 bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-slate-300 rounded-xl transition relative"
            title={getTranslation(language, 'notifications')}
          >
            <Bell className="w-4 h-4" />
            {unreadNotifs.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center animate-pulse">
                {unreadNotifs.length}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl z-50 overflow-hidden animate-in fade-in duration-150">
              <div className="p-3.5 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h4 className="font-semibold text-white text-xs">Notifications</h4>
                  <span className="px-2 py-0.5 bg-blue-500/10 text-blue-400 text-[10px] rounded-full font-mono">
                    {unreadNotifs.length} unread
                  </span>
                </div>
                {notifications.length > 0 && (
                  <button
                    onClick={clearAllNotifications}
                    className="text-[11px] text-slate-400 hover:text-rose-400 flex items-center gap-1 transition"
                  >
                    <Trash2 className="w-3 h-3" /> Clear
                  </button>
                )}
              </div>

              <div className="max-h-72 overflow-y-auto divide-y divide-slate-800/60">
                {notifications.length === 0 ? (
                  <div className="p-6 text-center text-slate-500 text-xs">No notifications yet</div>
                ) : (
                  notifications.map((notif) => (
                    <div
                      key={notif.id}
                      onClick={() => {
                        markNotificationRead(notif.id);
                        if (notif.actionTab) setActiveTab(notif.actionTab);
                        setNotifOpen(false);
                      }}
                      className={`p-3 text-xs cursor-pointer transition ${
                        notif.read ? 'opacity-60 bg-slate-950/20' : 'bg-slate-800/40 hover:bg-slate-800'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-slate-200">{notif.title}</span>
                        <span className="text-[10px] text-slate-500">{notif.timestamp}</span>
                      </div>
                      <p className="text-slate-400 text-[11px] leading-relaxed">{notif.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Language Switcher */}
        <div className="relative">
          <button
            onClick={() => setLangOpen(!langOpen)}
            className="p-2 bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-slate-300 rounded-xl transition flex items-center gap-1"
          >
            <Globe className="w-4 h-4 text-blue-400" />
            <span className="text-xs font-semibold uppercase">{language}</span>
          </button>

          {langOpen && (
            <div className="absolute right-0 mt-2 w-36 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-1 z-50 text-xs">
              <button
                onClick={() => handleLanguageSelect('en')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg transition ${
                  language === 'en' ? 'bg-blue-600/20 text-blue-400 font-semibold' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <span>English (LTR)</span>
                {language === 'en' && <Check className="w-3.5 h-3.5" />}
              </button>
              <button
                onClick={() => handleLanguageSelect('ar')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg transition ${
                  language === 'ar' ? 'bg-blue-600/20 text-blue-400 font-semibold' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <span>العربية (RTL)</span>
                {language === 'ar' && <Check className="w-3.5 h-3.5" />}
              </button>
              <button
                onClick={() => handleLanguageSelect('fr')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg transition ${
                  language === 'fr' ? 'bg-blue-600/20 text-blue-400 font-semibold' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <span>Français (LTR)</span>
                {language === 'fr' && <Check className="w-3.5 h-3.5" />}
              </button>
            </div>
          )}
        </div>

        {/* Theme Switcher */}
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-2 bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-slate-300 rounded-xl transition"
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
        >
          {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-400" />}
        </button>

        {/* User Profile */}
        <div className="relative">
          <button
            onClick={() => setUserOpen(!userOpen)}
            className="flex items-center gap-2 p-1 bg-slate-900/80 hover:bg-slate-800 border border-slate-800 rounded-xl transition"
          >
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xs shadow">
              {settings.currentUserName[0]}
            </div>
          </button>

          {userOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-2 z-50 animate-in fade-in duration-100 text-xs">
              <div className="p-2 border-b border-slate-800 mb-1">
                <div className="font-semibold text-slate-100">{settings.currentUserName}</div>
                <div className="text-[10px] text-blue-400 flex items-center gap-1 mt-0.5">
                  <ShieldCheck className="w-3 h-3" /> Role: {settings.currentUserRole.toUpperCase()}
                </div>
              </div>

              <button
                onClick={() => {
                  setActiveTab('settings');
                  setUserOpen(false);
                }}
                className="w-full flex items-center gap-2 px-3 py-2 text-slate-300 hover:bg-slate-800 rounded-xl transition"
              >
                <User className="w-3.5 h-3.5 text-slate-400" /> User & Business Profile
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
