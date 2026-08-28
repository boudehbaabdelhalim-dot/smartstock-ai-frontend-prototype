import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { CommandPalette } from '../common/CommandPalette';
import { QuickAddModal } from '../common/QuickAddModal';
import { ToastContainer } from '../common/Toast';

import { DashboardView } from '../views/DashboardView';
import { POSView } from '../views/POSView';
import { ProductsView } from '../views/ProductsView';
import { InventoryView } from '../views/InventoryView';
import { WarehousesView } from '../views/WarehousesView';
import { PurchasesView } from '../views/PurchasesView';
import { SuppliersView } from '../views/SuppliersView';
import { CustomersView } from '../views/CustomersView';
import { LoyaltyView } from '../views/LoyaltyView';
import { InvoicesView } from '../views/InvoicesView';
import { ReturnsView } from '../views/ReturnsView';
import { AccountingView } from '../views/AccountingView';
import { AnalyticsView } from '../views/AnalyticsView';
import { ReportsView } from '../views/ReportsView';
import { EmployeesView } from '../views/EmployeesView';
import { BranchesView } from '../views/BranchesView';
import { AICenterView } from '../views/AICenterView';
import { AIAutopilotView } from '../views/AIAutopilotView';
import { BarcodeQRView } from '../views/BarcodeQRView';
import { CameraAIView } from '../views/CameraAIView';
import { OCRView } from '../views/OCRView';
import { CustomerPortalView } from '../views/CustomerPortalView';
import { SettingsView } from '../views/SettingsView';

export const Shell: React.FC = () => {
  const { activeTab, isRTL } = useApp();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView />;
      case 'pos':
        return <POSView />;
      case 'products':
        return <ProductsView />;
      case 'inventory':
        return <InventoryView />;
      case 'warehouses':
        return <WarehousesView />;
      case 'purchases':
        return <PurchasesView />;
      case 'suppliers':
        return <SuppliersView />;
      case 'customers':
        return <CustomersView />;
      case 'loyalty':
        return <LoyaltyView />;
      case 'invoices':
        return <InvoicesView />;
      case 'returns':
        return <ReturnsView />;
      case 'accounting':
        return <AccountingView />;
      case 'analytics':
        return <AnalyticsView />;
      case 'reports':
        return <ReportsView />;
      case 'employees':
        return <EmployeesView />;
      case 'branches':
        return <BranchesView />;
      case 'ai-center':
        return <AICenterView />;
      case 'ai-autopilot':
        return <AIAutopilotView />;
      case 'barcode':
        return <BarcodeQRView />;
      case 'camera':
        return <CameraAIView />;
      case 'ocr':
        return <OCRView />;
      case 'customer-portal':
        return <CustomerPortalView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className={`min-h-screen bg-[#0b0f17] text-slate-100 flex flex-col md:flex-row ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Sidebar Navigation */}
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen overflow-x-hidden">
        {/* Top Header Bar */}
        <TopBar setMobileOpen={setMobileOpen} />

        {/* Viewport View Container */}
        <main className="flex-1 p-4 md:p-6 max-w-7xl w-full mx-auto">
          {renderActiveView()}
        </main>
      </div>

      {/* Global Overlays & Notifications */}
      <CommandPalette />
      <QuickAddModal />
      <ToastContainer />
    </div>
  );
};
