import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { getTranslation } from '../../utils/i18n';
import { 
  Package, Search, Plus, Edit, Trash2, Eye, 
  Copy, X, AlertTriangle 
} from 'lucide-react';
import { Product } from '../../types';

export const ProductsView: React.FC = () => {
  const { 
    products, categories, suppliers, createProduct, 
    updateProduct, deleteProduct, addStock, settings, language 
  } = useApp();

  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  // Drawer / Modals state
  const [viewProduct, setViewProduct] = useState<Product | null>(null);
  const [editModalProduct, setEditModalProduct] = useState<Partial<Product> | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [addStockModal, setAddStockModal] = useState<{ id: string; name: string; current: number } | null>(null);
  const [stockInput, setStockInput] = useState('10');

  // Form state for Add/Edit product modal
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    sku: '',
    barcode: '',
    category: 'Beverages',
    brand: '',
    purchasePrice: 10,
    sellingPrice: 15,
    taxRate: 19,
    stock: 25,
    minStock: 5,
    maxStock: 100,
    unit: 'Unit',
    status: 'active',
  });

  const filteredProducts = products.filter((p) => {
    const matchesCat = selectedCat === 'all' || p.category === selectedCat;
    const matchesStatus = selectedStatus === 'all' || p.status === selectedStatus;
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase()) ||
      p.barcode.includes(search);
    return matchesCat && matchesStatus && matchesSearch;
  });

  const handleOpenAdd = () => {
    setFormData({
      name: '',
      sku: 'SKU-' + Math.floor(1000 + Math.random() * 9000),
      barcode: '613' + Math.floor(10000000 + Math.random() * 90000000),
      category: categories[0]?.name || 'Beverages',
      brand: 'Brand Co',
      purchasePrice: 10,
      sellingPrice: 18,
      taxRate: 19,
      stock: 30,
      minStock: 5,
      maxStock: 150,
      unit: 'Unit',
      status: 'active',
    });
    setIsAddModalOpen(true);
  };

  const handleOpenEdit = (p: Product) => {
    setFormData({ ...p });
    setEditModalProduct(p);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.sellingPrice) return;

    if (editModalProduct && editModalProduct.id) {
      updateProduct(formData as Product);
      setEditModalProduct(null);
    } else {
      createProduct({
        name: formData.name || 'New Product',
        nameAr: formData.nameAr,
        nameFr: formData.nameFr,
        sku: formData.sku || 'SKU-' + Math.floor(1000 + Math.random() * 9000),
        barcode: formData.barcode || '613' + Math.floor(10000000 + Math.random() * 90000000),
        category: formData.category || 'General',
        brand: formData.brand || 'Generic',
        purchasePrice: Number(formData.purchasePrice) || 0,
        sellingPrice: Number(formData.sellingPrice) || 0,
        taxRate: Number(formData.taxRate) || 19,
        stock: Number(formData.stock) || 0,
        minStock: Number(formData.minStock) || 5,
        maxStock: Number(formData.maxStock) || 100,
        unit: formData.unit || 'Unit',
        warehouseId: 'wh-1',
        branchId: 'br-1',
        supplierId: formData.supplierId,
        description: formData.description,
        ingredients: formData.ingredients,
        allergens: formData.allergens,
        calories: formData.calories,
        status: (Number(formData.stock) || 0) <= 0 ? 'out_of_stock' : (Number(formData.stock) || 0) <= (Number(formData.minStock) || 5) ? 'low_stock' : 'active',
      });
      setIsAddModalOpen(false);
    }
  };

  const handleDuplicate = (p: Product) => {
    createProduct({
      ...p,
      name: `${p.name} (Copy)`,
      sku: `${p.sku}-COPY`,
      barcode: '613' + Math.floor(10000000 + Math.random() * 90000000),
    });
  };

  const handleAddStockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addStockModal) return;
    const qty = parseInt(stockInput) || 0;
    if (qty > 0) {
      addStock(addStockModal.id, qty, 'wh-1');
    }
    setAddStockModal(null);
    setStockInput('10');
  };

  return (
    <div className="space-y-5 pb-12">
      {/* Top Header & Action Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-white flex items-center gap-2">
            <Package className="w-5 h-5 text-blue-400" />
            <span>Product Catalog ({products.length})</span>
          </h1>
          <p className="text-xs text-slate-400">
            Manage prices, stock levels, margins & product specifications.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl transition shadow-lg shadow-blue-600/25 flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>{getTranslation(language, 'newProduct')}</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="card-luxury p-3.5 rounded-2xl flex flex-wrap items-center gap-3">
        {/* Search */}
        <div className="flex-1 min-w-[200px] flex items-center gap-2.5 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, SKU, or barcode..."
            className="w-full bg-transparent text-slate-100 placeholder-slate-500 focus:outline-none"
          />
        </div>

        {/* Category Filter */}
        <select
          value={selectedCat}
          onChange={(e) => setSelectedCat(e.target.value)}
          className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none"
        >
          <option value="all">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.name}>{c.name}</option>
          ))}
        </select>

        {/* Status Filter */}
        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none"
        >
          <option value="all">All Stock Statuses</option>
          <option value="active">Active In-Stock</option>
          <option value="low_stock">Low Stock Warning</option>
          <option value="out_of_stock">Out of Stock</option>
        </select>
      </div>

      {/* Products Data Table */}
      <div className="card-luxury rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-950/60 border-b border-slate-800 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-3 px-4">SKU / Barcode</th>
                <th className="py-3 px-4">Product Name</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Cost Price</th>
                <th className="py-3 px-4">Sell Price</th>
                <th className="py-3 px-4">Margin %</th>
                <th className="py-3 px-4">Stock</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-8 text-center text-slate-500">
                    No matching products found.
                  </td>
                </tr>
              ) : (
                filteredProducts.map((p) => {
                  const marginPct = p.sellingPrice > 0 ? (((p.sellingPrice - p.purchasePrice) / p.sellingPrice) * 100).toFixed(1) : '0';

                  return (
                    <tr key={p.id} className="hover:bg-slate-800/40 transition">
                      <td className="py-3 px-4 font-mono text-slate-400">
                        <div className="font-semibold text-slate-200">{p.sku}</div>
                        <div className="text-[10px] text-slate-500">{p.barcode}</div>
                      </td>

                      <td className="py-3 px-4">
                        <div className="font-semibold text-slate-100">{p.name}</div>
                        <div className="text-[10px] text-slate-400">{p.brand}</div>
                      </td>

                      <td className="py-3 px-4 text-slate-300">
                        <span className="px-2 py-0.5 bg-slate-800 rounded-md text-[11px]">
                          {p.category}
                        </span>
                      </td>

                      <td className="py-3 px-4 text-slate-400">
                        {settings.currencySymbol}{p.purchasePrice.toFixed(2)}
                      </td>

                      <td className="py-3 px-4 font-bold text-slate-100">
                        {settings.currencySymbol}{p.sellingPrice.toFixed(2)}
                      </td>

                      <td className="py-3 px-4 font-medium text-emerald-400">
                        +{marginPct}%
                      </td>

                      <td className="py-3 px-4">
                        <div className="font-bold text-white flex items-center gap-1.5">
                          <span>{p.stock}</span>
                          <span className="text-[10px] font-normal text-slate-400">{p.unit}s</span>
                          <button
                            onClick={() => setAddStockModal({ id: p.id, name: p.name, current: p.stock })}
                            className="p-1 text-blue-400 hover:text-white bg-blue-500/10 hover:bg-blue-600 rounded-md transition ml-1"
                            title="Quick Add Stock"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </td>

                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            p.status === 'out_of_stock'
                              ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                              : p.status === 'low_stock'
                              ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                              : 'bg-emerald-500/10 text-emerald-400'
                          }`}
                        >
                          {p.status.replace('_', ' ').toUpperCase()}
                        </span>
                      </td>

                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => setViewProduct(p)}
                            className="p-1.5 text-slate-400 hover:text-white bg-slate-800 rounded-lg hover:bg-slate-700 transition"
                            title="View Specs & Drawer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleOpenEdit(p)}
                            className="p-1.5 text-slate-400 hover:text-blue-400 bg-slate-800 rounded-lg hover:bg-slate-700 transition"
                            title="Edit Product"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDuplicate(p)}
                            className="p-1.5 text-slate-400 hover:text-emerald-400 bg-slate-800 rounded-lg hover:bg-slate-700 transition"
                            title="Duplicate"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setDeleteConfirmId(p.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-400 bg-slate-800 rounded-lg hover:bg-slate-700 transition"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* VIEW PRODUCT DETAIL SIDE DRAWER */}
      {viewProduct && (
        <div className="fixed inset-0 z-[999] bg-black/60 backdrop-blur-sm flex justify-end animate-in fade-in">
          <div className="bg-slate-900 border-l border-slate-800 w-full max-w-md h-full p-6 flex flex-col justify-between overflow-y-auto space-y-6">
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h3 className="font-extrabold text-white text-lg">{viewProduct.name}</h3>
                  <span className="text-xs text-blue-400 font-mono">SKU: {viewProduct.sku}</span>
                </div>
                <button onClick={() => setViewProduct(null)} className="p-1 text-slate-400 hover:text-white rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Core Financial Telemetry */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <div className="text-slate-400 mb-1">Selling Price</div>
                  <div className="text-lg font-bold text-emerald-400">{settings.currencySymbol}{viewProduct.sellingPrice.toFixed(2)}</div>
                </div>
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <div className="text-slate-400 mb-1">Purchase Cost</div>
                  <div className="text-lg font-bold text-slate-200">{settings.currencySymbol}{viewProduct.purchasePrice.toFixed(2)}</div>
                </div>
              </div>

              {/* Barcode & QR Code card */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-center space-y-2">
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Barcode & Scanner Tag</div>
                <div className="bg-white p-3 rounded-xl inline-block">
                  {/* Visual Barcode SVG simulation */}
                  <div className="font-mono text-black font-extrabold tracking-widest text-lg">
                    ||| | |||| | ||| {viewProduct.barcode}
                  </div>
                </div>
                <div className="text-[11px] text-slate-400 font-mono">{viewProduct.barcode}</div>
              </div>

              {/* Nutrition & Specifications */}
              <div className="space-y-2 text-xs">
                <h4 className="font-bold text-slate-200 border-b border-slate-800 pb-1">Product Details & Specs</h4>
                <div className="space-y-1.5 text-slate-300">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Category:</span>
                    <span>{viewProduct.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Brand / Manufacturer:</span>
                    <span>{viewProduct.brand}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Tax Rate:</span>
                    <span>{viewProduct.taxRate}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Min Safety Stock:</span>
                    <span>{viewProduct.minStock} {viewProduct.unit}s</span>
                  </div>
                </div>
              </div>

              {viewProduct.description && (
                <div className="text-xs space-y-1">
                  <span className="font-semibold text-slate-300">Description:</span>
                  <p className="text-slate-400 leading-relaxed bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                    {viewProduct.description}
                  </p>
                </div>
              )}
            </div>

            <button
              onClick={() => {
                handleOpenEdit(viewProduct);
                setViewProduct(null);
              }}
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl transition"
            >
              Edit Product Details
            </button>
          </div>
        </div>
      )}

      {/* ADD / EDIT PRODUCT MODAL */}
      {(isAddModalOpen || editModalProduct) && (
        <div className="fixed inset-0 z-[999] bg-black/70 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
              <h3 className="font-extrabold text-white text-base">
                {editModalProduct ? `Edit ${editModalProduct.name}` : getTranslation(language, 'newProduct')}
              </h3>
              <button
                onClick={() => {
                  setIsAddModalOpen(false);
                  setEditModalProduct(null);
                }}
                className="p-1 text-slate-400 hover:text-white rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="p-6 overflow-y-auto space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Product Name (EN) *</label>
                  <input
                    type="text"
                    value={formData.name || ''}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Espresso Coffee Beans 1kg"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Arabic Name (الاسم بالعربية)</label>
                  <input
                    type="text"
                    value={formData.nameAr || ''}
                    onChange={(e) => setFormData({ ...formData, nameAr: e.target.value })}
                    placeholder="حبوب قهوة اسبريسو"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">SKU *</label>
                  <input
                    type="text"
                    value={formData.sku || ''}
                    onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Barcode</label>
                  <input
                    type="text"
                    value={formData.barcode || ''}
                    onChange={(e) => setFormData({ ...formData, barcode: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-blue-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Category</label>
                  <select
                    value={formData.category || 'Beverages'}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-blue-500"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Purchase Price ($) *</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.purchasePrice ?? 10}
                    onChange={(e) => setFormData({ ...formData, purchasePrice: parseFloat(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Selling Price ($) *</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.sellingPrice ?? 15}
                    onChange={(e) => setFormData({ ...formData, sellingPrice: parseFloat(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Tax Rate (%)</label>
                  <input
                    type="number"
                    value={formData.taxRate ?? 19}
                    onChange={(e) => setFormData({ ...formData, taxRate: parseFloat(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Current Stock *</label>
                  <input
                    type="number"
                    value={formData.stock ?? 20}
                    onChange={(e) => setFormData({ ...formData, stock: parseInt(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Min Safety Stock</label>
                  <input
                    type="number"
                    value={formData.minStock ?? 5}
                    onChange={(e) => setFormData({ ...formData, minStock: parseInt(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Primary Supplier</label>
                  <select
                    value={formData.supplierId || ''}
                    onChange={(e) => setFormData({ ...formData, supplierId: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-blue-500"
                  >
                    <option value="">Select Supplier</option>
                    {suppliers.map((s) => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-medium mb-1">Description</label>
                <textarea
                  value={formData.description || ''}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={2}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-blue-500 resize-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddModalOpen(false);
                    setEditModalProduct(null);
                  }}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-xl text-slate-300 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition shadow-lg shadow-blue-600/20"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* QUICK ADD STOCK MODAL */}
      {addStockModal && (
        <div className="fixed inset-0 z-[999] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-sm rounded-2xl shadow-2xl p-5 space-y-4">
            <h3 className="font-bold text-white text-sm">Add Stock to {addStockModal.name}</h3>
            <p className="text-xs text-slate-400">Current Stock: {addStockModal.current} units</p>

            <form onSubmit={handleAddStockSubmit} className="space-y-3">
              <input
                type="number"
                value={stockInput}
                onChange={(e) => setStockInput(e.target.value)}
                placeholder="Quantity to add"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 text-xs focus:outline-none focus:border-blue-500"
                autoFocus
              />
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setAddStockModal(null)} className="px-3 py-1.5 bg-slate-800 text-slate-300 text-xs rounded-xl">
                  Cancel
                </button>
                <button type="submit" className="px-4 py-1.5 bg-blue-600 text-white text-xs font-bold rounded-xl">
                  Add Stock
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION DIALOG */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-[999] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-rose-500/30 w-full max-w-sm rounded-2xl shadow-2xl p-5 space-y-4 text-center">
            <AlertTriangle className="w-10 h-10 text-rose-400 mx-auto" />
            <div>
              <h3 className="font-bold text-white text-base">Are you sure?</h3>
              <p className="text-xs text-slate-400 mt-1">This product will be permanently deleted from the database.</p>
            </div>
            <div className="flex justify-center gap-2 pt-2">
              <button onClick={() => setDeleteConfirmId(null)} className="px-4 py-2 bg-slate-800 text-slate-300 text-xs rounded-xl">
                Cancel
              </button>
              <button
                onClick={() => {
                  deleteProduct(deleteConfirmId);
                  setDeleteConfirmId(null);
                }}
                className="px-4 py-2 bg-rose-600 text-white text-xs font-bold rounded-xl"
              >
                Yes, Delete Product
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
