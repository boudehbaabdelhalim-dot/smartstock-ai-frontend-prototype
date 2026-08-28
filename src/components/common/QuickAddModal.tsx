import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { getTranslation } from '../../utils/i18n';
import { 
  ShoppingCart, Package, Users, Truck, ShoppingBag, DollarSign, 
  Scan, FileCode, X, PlusCircle 
} from 'lucide-react';
import { NavigationTab } from '../../types';

export const QuickAddModal: React.FC = () => {
  const { 
    isQuickAddOpen, setIsQuickAddOpen, 
    setActiveTab, language, 
    createProduct, createCustomer, createSupplier, addExpense 
  } = useApp();

  const [activeForm, setActiveForm] = useState<'menu' | 'product' | 'customer' | 'supplier' | 'expense'>('menu');

  // Simple quick form states
  const [prodName, setProdName] = useState('');
  const [prodSku, setProdSku] = useState('');
  const [prodCost, setProdCost] = useState('');
  const [prodPrice, setProdPrice] = useState('');
  const [prodStock, setProdStock] = useState('');

  const [custName, setCustName] = useState('');
  const [custPhone, setCustPhone] = useState('');
  const [custEmail, setCustEmail] = useState('');

  const [supName, setSupName] = useState('');
  const [supContact, setSupContact] = useState('');
  const [supPhone, setSupPhone] = useState('');

  const [expTitle, setExpTitle] = useState('');
  const [expAmount, setExpAmount] = useState('');
  const [expCategory, setExpCategory] = useState<'rent' | 'salary' | 'utilities' | 'logistics' | 'marketing' | 'other'>('utilities');

  if (!isQuickAddOpen) return null;

  const handleClose = () => {
    setIsQuickAddOpen(false);
    setActiveForm('menu');
  };

  const handleNavigate = (tab: NavigationTab) => {
    setActiveTab(tab);
    handleClose();
  };

  const submitProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName || !prodPrice) return;
    createProduct({
      name: prodName,
      sku: prodSku || 'SKU-' + Math.floor(1000 + Math.random() * 9000),
      barcode: '613' + Math.floor(10000000 + Math.random() * 90000000),
      category: 'Fresh Grocery',
      brand: 'General',
      purchasePrice: parseFloat(prodCost) || 0,
      sellingPrice: parseFloat(prodPrice) || 0,
      taxRate: 19,
      stock: parseInt(prodStock) || 10,
      minStock: 5,
      maxStock: 100,
      unit: 'Unit',
      warehouseId: 'wh-1',
      branchId: 'br-1',
      status: 'active',
    });
    handleClose();
  };

  const submitCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!custName) return;
    createCustomer({
      name: custName,
      phone: custPhone || '+213 550 00 00 00',
      email: custEmail || 'customer@example.com',
      address: 'Main City',
    });
    handleClose();
  };

  const submitSupplier = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supName) return;
    createSupplier({
      name: supName,
      contactPerson: supContact || 'Agent',
      phone: supPhone || '+213 21 00 00 00',
      email: 'contact@' + supName.toLowerCase().replace(/\s+/g, '') + '.com',
      address: 'Industrial Zone',
    });
    handleClose();
  };

  const submitExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expTitle || !expAmount) return;
    addExpense({
      title: expTitle,
      amount: parseFloat(expAmount) || 0,
      category: expCategory,
      date: new Date().toISOString().split('T')[0],
      branchId: 'br-1',
      paymentMethod: 'Cash',
    });
    handleClose();
  };

  return (
    <div className="fixed inset-0 z-[999] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div 
        className="bg-slate-900 border border-slate-700/60 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <PlusCircle className="w-5 h-5 text-blue-400" />
            <h3 className="font-semibold text-white text-base">
              {activeForm === 'menu' ? getTranslation(language, 'quickAdd') : `Add New ${activeForm.toUpperCase()}`}
            </h3>
          </div>
          <button onClick={handleClose} className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5">
          {activeForm === 'menu' && (
            <div className="grid grid-cols-2 gap-3 text-xs">
              <button
                onClick={() => handleNavigate('pos')}
                className="flex items-center gap-3 p-3.5 bg-slate-800/60 hover:bg-blue-600/20 border border-slate-700/60 hover:border-blue-500/40 rounded-xl text-left text-slate-200 transition group"
              >
                <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg group-hover:scale-105 transition">
                  <ShoppingCart className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-slate-100">{getTranslation(language, 'newSale')}</div>
                  <div className="text-[11px] text-slate-400">Launch Retail POS</div>
                </div>
              </button>

              <button
                onClick={() => setActiveForm('product')}
                className="flex items-center gap-3 p-3.5 bg-slate-800/60 hover:bg-emerald-600/20 border border-slate-700/60 hover:border-emerald-500/40 rounded-xl text-left text-slate-200 transition group"
              >
                <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg group-hover:scale-105 transition">
                  <Package className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-slate-100">{getTranslation(language, 'newProduct')}</div>
                  <div className="text-[11px] text-slate-400">Add to inventory</div>
                </div>
              </button>

              <button
                onClick={() => setActiveForm('customer')}
                className="flex items-center gap-3 p-3.5 bg-slate-800/60 hover:bg-purple-600/20 border border-slate-700/60 hover:border-purple-500/40 rounded-xl text-left text-slate-200 transition group"
              >
                <div className="p-2 bg-purple-500/10 text-purple-400 rounded-lg group-hover:scale-105 transition">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-slate-100">{getTranslation(language, 'newCustomer')}</div>
                  <div className="text-[11px] text-slate-400">Register CRM contact</div>
                </div>
              </button>

              <button
                onClick={() => setActiveForm('supplier')}
                className="flex items-center gap-3 p-3.5 bg-slate-800/60 hover:bg-amber-600/20 border border-slate-700/60 hover:border-amber-500/40 rounded-xl text-left text-slate-200 transition group"
              >
                <div className="p-2 bg-amber-500/10 text-amber-400 rounded-lg group-hover:scale-105 transition">
                  <Truck className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-slate-100">{getTranslation(language, 'newSupplier')}</div>
                  <div className="text-[11px] text-slate-400">Vendor database</div>
                </div>
              </button>

              <button
                onClick={() => handleNavigate('purchases')}
                className="flex items-center gap-3 p-3.5 bg-slate-800/60 hover:bg-cyan-600/20 border border-slate-700/60 hover:border-cyan-500/40 rounded-xl text-left text-slate-200 transition group"
              >
                <div className="p-2 bg-cyan-500/10 text-cyan-400 rounded-lg group-hover:scale-105 transition">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-slate-100">{getTranslation(language, 'newPurchase')}</div>
                  <div className="text-[11px] text-slate-400">Restock products</div>
                </div>
              </button>

              <button
                onClick={() => setActiveForm('expense')}
                className="flex items-center gap-3 p-3.5 bg-slate-800/60 hover:bg-rose-600/20 border border-slate-700/60 hover:border-rose-500/40 rounded-xl text-left text-slate-200 transition group"
              >
                <div className="p-2 bg-rose-500/10 text-rose-400 rounded-lg group-hover:scale-105 transition">
                  <DollarSign className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-slate-100">{getTranslation(language, 'newExpense')}</div>
                  <div className="text-[11px] text-slate-400">Log business expense</div>
                </div>
              </button>

              <button
                onClick={() => handleNavigate('barcode')}
                className="flex items-center gap-3 p-3.5 bg-slate-800/60 hover:bg-slate-700/80 border border-slate-700/60 rounded-xl text-left text-slate-200 transition group"
              >
                <div className="p-2 bg-slate-700/50 text-slate-300 rounded-lg group-hover:scale-105 transition">
                  <Scan className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-slate-100">{getTranslation(language, 'scanBarcode')}</div>
                  <div className="text-[11px] text-slate-400">Hardware & QR Scanner</div>
                </div>
              </button>

              <button
                onClick={() => handleNavigate('ocr')}
                className="flex items-center gap-3 p-3.5 bg-slate-800/60 hover:bg-indigo-600/20 border border-slate-700/60 hover:border-indigo-500/40 rounded-xl text-left text-slate-200 transition group"
              >
                <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-lg group-hover:scale-105 transition">
                  <FileCode className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-slate-100">{getTranslation(language, 'readInvoice')}</div>
                  <div className="text-[11px] text-slate-400">AI OCR scanner</div>
                </div>
              </button>
            </div>
          )}

          {/* Quick Product Form */}
          {activeForm === 'product' && (
            <form onSubmit={submitProduct} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-400 font-medium mb-1">Product Name *</label>
                <input
                  type="text"
                  value={prodName}
                  onChange={(e) => setProdName(e.target.value)}
                  placeholder="e.g. Espresso Coffee Beans 1kg"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-blue-500"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">SKU</label>
                  <input
                    type="text"
                    value={prodSku}
                    onChange={(e) => setProdSku(e.target.value)}
                    placeholder="BEV-001"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Initial Stock *</label>
                  <input
                    type="number"
                    value={prodStock}
                    onChange={(e) => setProdStock(e.target.value)}
                    placeholder="50"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Cost Price ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={prodCost}
                    onChange={(e) => setProdCost(e.target.value)}
                    placeholder="12.00"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Selling Price ($) *</label>
                  <input
                    type="number"
                    step="0.01"
                    value={prodPrice}
                    onChange={(e) => setProdPrice(e.target.value)}
                    placeholder="19.50"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
              </div>
              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
                <button type="button" onClick={() => setActiveForm('menu')} className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-xl text-slate-300 font-medium transition">
                  Back
                </button>
                <button type="submit" className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold transition">
                  Save Product
                </button>
              </div>
            </form>
          )}

          {/* Quick Customer Form */}
          {activeForm === 'customer' && (
            <form onSubmit={submitCustomer} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-400 font-medium mb-1">Customer Full Name *</label>
                <input
                  type="text"
                  value={custName}
                  onChange={(e) => setCustName(e.target.value)}
                  placeholder="Kamel Mahmoudi"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-purple-500"
                  required
                />
              </div>
              <div>
                <label className="block text-slate-400 font-medium mb-1">Phone Number</label>
                <input
                  type="text"
                  value={custPhone}
                  onChange={(e) => setCustPhone(e.target.value)}
                  placeholder="+213 555 12 34 56"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label className="block text-slate-400 font-medium mb-1">Email</label>
                <input
                  type="email"
                  value={custEmail}
                  onChange={(e) => setCustEmail(e.target.value)}
                  placeholder="kamel@example.com"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-purple-500"
                />
              </div>
              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
                <button type="button" onClick={() => setActiveForm('menu')} className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-xl text-slate-300 font-medium transition">
                  Back
                </button>
                <button type="submit" className="px-5 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-semibold transition">
                  Save Customer
                </button>
              </div>
            </form>
          )}

          {/* Quick Expense Form */}
          {activeForm === 'expense' && (
            <form onSubmit={submitExpense} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-400 font-medium mb-1">Expense Description *</label>
                <input
                  type="text"
                  value={expTitle}
                  onChange={(e) => setExpTitle(e.target.value)}
                  placeholder="e.g. Utility bill or Office Supplies"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-rose-500"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Amount ($) *</label>
                  <input
                    type="number"
                    step="0.01"
                    value={expAmount}
                    onChange={(e) => setExpAmount(e.target.value)}
                    placeholder="150.00"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-rose-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Category</label>
                  <select
                    value={expCategory}
                    onChange={(e) => setExpCategory(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-rose-500"
                  >
                    <option value="utilities">Utilities</option>
                    <option value="rent">Rent</option>
                    <option value="salary">Salary</option>
                    <option value="logistics">Logistics</option>
                    <option value="marketing">Marketing</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
                <button type="button" onClick={() => setActiveForm('menu')} className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-xl text-slate-300 font-medium transition">
                  Back
                </button>
                <button type="submit" className="px-5 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl font-semibold transition">
                  Record Expense
                </button>
              </div>
            </form>
          )}

          {/* Quick Supplier Form */}
          {activeForm === 'supplier' && (
            <form onSubmit={submitSupplier} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-400 font-medium mb-1">Supplier Company Name *</label>
                <input
                  type="text"
                  value={supName}
                  onChange={(e) => setSupName(e.target.value)}
                  placeholder="Atlas Beverage Traders"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-amber-500"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Contact Person</label>
                  <input
                    type="text"
                    value={supContact}
                    onChange={(e) => setSupContact(e.target.value)}
                    placeholder="Farid Henni"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={supPhone}
                    onChange={(e) => setSupPhone(e.target.value)}
                    placeholder="+213 21 77 88 99"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>
              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
                <button type="button" onClick={() => setActiveForm('menu')} className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-xl text-slate-300 font-medium transition">
                  Back
                </button>
                <button type="submit" className="px-5 py-2 bg-amber-600 hover:bg-amber-500 text-white rounded-xl font-semibold transition">
                  Save Supplier
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
