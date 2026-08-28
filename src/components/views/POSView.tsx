import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { getTranslation } from '../../utils/i18n';
import { 
  Search, Scan, ShoppingCart, Trash2, Plus, Minus, 
  CreditCard, Banknote, ShieldCheck, CheckCircle2, 
  Printer, Pause, Play, Sparkles, X, ArrowRight 
} from 'lucide-react';
import { Sale } from '../../types';

export const POSView: React.FC = () => {
  const { 
    products, categories, customers, posCart, addToCart, 
    removeFromCart, updateCartQuantity, 
    clearCart, createSale, selectedCustomerId, setSelectedCustomerId, 
    settings, language, addToast 
  } = useApp();

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [barcodeInput, setBarcodeInput] = useState<string>('');

  // Payment Modal Simulation state
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState<boolean>(false);
  const [paymentMethod, setPaymentMethod] = useState<Sale['paymentMethod']>('card');
  const [paymentStep, setPaymentStep] = useState<'select' | 'processing' | 'approved'>('select');
  const [completedSale, setCompletedSale] = useState<Sale | null>(null);

  // Held sale buffer
  const [heldCart, setHeldCart] = useState<typeof posCart | null>(null);

  // Barcode Submission
  const handleBarcodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!barcodeInput) return;

    const matchedProduct = products.find(
      (p) => p.barcode === barcodeInput || p.sku.toLowerCase() === barcodeInput.toLowerCase()
    );

    if (matchedProduct) {
      addToCart(matchedProduct);
      setBarcodeInput('');
    } else {
      addToast('Barcode Not Found', `No product matches "${barcodeInput}". Try typing product name.`, 'warning');
    }
  };

  // Category & Search Filters
  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.barcode.includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  // Totals calculations
  let cartSubtotal = 0;
  let cartDiscount = 0;

  posCart.forEach((item) => {
    const itemSub = item.product.sellingPrice * item.quantity;
    const itemDisc = (itemSub * item.discountPercentage) / 100;
    cartSubtotal += itemSub;
    cartDiscount += itemDisc;
  });

  const cartTax = ((cartSubtotal - cartDiscount) * settings.taxRate) / 100;
  const cartGrandTotal = cartSubtotal - cartDiscount;

  // Execute Payment Simulation Flow
  const handleStartPayment = () => {
    if (posCart.length === 0) {
      addToast('Empty Cart', 'Please add at least one product before payment.', 'warning');
      return;
    }
    setPaymentStep('select');
    setIsPaymentModalOpen(true);
  };

  const handleConfirmPayment = () => {
    setPaymentStep('processing');
    setTimeout(() => {
      const saleResult = createSale(paymentMethod);
      if (saleResult) {
        setCompletedSale(saleResult);
        setPaymentStep('approved');
      } else {
        setIsPaymentModalOpen(false);
      }
    }, 1500);
  };

  const handleHoldSale = () => {
    if (posCart.length === 0) return;
    setHeldCart([...posCart]);
    clearCart();
    addToast('Sale Suspended', 'Order saved in temporary queue.', 'info');
  };

  const handleResumeSale = () => {
    if (!heldCart) return;
    heldCart.forEach((item) => {
      addToCart(item.product);
    });
    setHeldCart(null);
    addToast('Sale Resumed', 'Restored held order to cart.', 'success');
  };

  return (
    <div className="h-[calc(100vh-5rem)] flex flex-col lg:flex-row gap-4 overflow-hidden pb-2">
      {/* LEFT / CENTER: Products Grid & Search Bar */}
      <div className="flex-1 flex flex-col gap-3 min-w-0 overflow-hidden">
        {/* Top Search & Barcode Bar */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3 flex flex-wrap items-center gap-3 shrink-0">
          {/* Text Search */}
          <div className="flex-1 flex items-center gap-2.5 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={getTranslation(language, 'searchProducts')}
              className="w-full bg-transparent text-slate-100 placeholder-slate-500 text-xs focus:outline-none"
            />
          </div>

          {/* Barcode Fast Scanner Simulation */}
          <form onSubmit={handleBarcodeSubmit} className="flex items-center gap-2 bg-slate-950 border border-blue-500/30 rounded-xl px-3 py-2 w-56">
            <Scan className="w-4 h-4 text-blue-400 shrink-0" />
            <input
              type="text"
              value={barcodeInput}
              onChange={(e) => setBarcodeInput(e.target.value)}
              placeholder={getTranslation(language, 'typeBarcode')}
              className="w-full bg-transparent text-slate-100 placeholder-slate-500 text-xs font-mono focus:outline-none"
            />
          </form>
        </div>

        {/* Categories Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 shrink-0 scrollbar-none">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
              selectedCategory === 'all'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            All Items ({products.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.name)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                selectedCategory === cat.name
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {language === 'ar' ? cat.nameAr : language === 'fr' ? cat.nameFr : cat.name}
            </button>
          ))}
        </div>

        {/* Product Card Grid */}
        <div className="flex-1 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 pr-1">
          {filteredProducts.map((product) => {
            const isLowStock = product.stock <= product.minStock;
            const isOutOfStock = product.stock <= 0;

            return (
              <button
                key={product.id}
                onClick={() => addToCart(product)}
                disabled={isOutOfStock}
                className={`flex flex-col justify-between p-3 rounded-2xl text-left border transition relative group ${
                  isOutOfStock
                    ? 'bg-slate-950/40 border-slate-800/40 opacity-50 cursor-not-allowed'
                    : 'bg-slate-900 border-slate-800 hover:border-blue-500/50 hover:bg-slate-800/70 shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                      {product.sku}
                    </span>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        isOutOfStock
                          ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                          : isLowStock
                          ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                          : 'bg-emerald-500/10 text-emerald-400'
                      }`}
                    >
                      {product.stock} {product.unit}s
                    </span>
                  </div>

                  <h4 className="font-semibold text-slate-100 text-xs line-clamp-2 leading-snug">
                    {language === 'ar' && product.nameAr ? product.nameAr : language === 'fr' && product.nameFr ? product.nameFr : product.name}
                  </h4>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-800/60 flex items-center justify-between">
                  <span className="text-xs text-slate-400">{product.brand}</span>
                  <span className="text-sm font-extrabold text-blue-400">
                    {settings.currencySymbol}{product.sellingPrice.toFixed(2)}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* RIGHT: Current Cart & Payment Actions Terminal */}
      <div className="w-full lg:w-96 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col justify-between shrink-0 overflow-hidden shadow-2xl">
        {/* Cart Header & Customer Selector */}
        <div className="p-4 border-b border-slate-800 space-y-3 shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingCart className="w-4 h-4 text-blue-400" />
              <h3 className="font-bold text-white text-sm">{getTranslation(language, 'cartTitle')}</h3>
              <span className="text-xs text-slate-400">({posCart.length})</span>
            </div>

            <div className="flex items-center gap-1">
              {heldCart ? (
                <button
                  onClick={handleResumeSale}
                  className="px-2 py-1 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 rounded-lg text-xs font-semibold flex items-center gap-1"
                >
                  <Play className="w-3 h-3" /> Resume Order
                </button>
              ) : (
                <button
                  onClick={handleHoldSale}
                  disabled={posCart.length === 0}
                  className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition disabled:opacity-30"
                  title={getTranslation(language, 'holdSale')}
                >
                  <Pause className="w-4 h-4" />
                </button>
              )}

              <button
                onClick={clearCart}
                disabled={posCart.length === 0}
                className="p-1.5 text-slate-400 hover:text-rose-400 rounded-lg hover:bg-slate-800 transition disabled:opacity-30"
                title={getTranslation(language, 'clearCart')}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Customer Selection CRM Dropdown */}
          <div className="flex items-center gap-2">
            <select
              value={selectedCustomerId || ''}
              onChange={(e) => setSelectedCustomerId(e.target.value || null)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
            >
              <option value="">Walk-in Customer (Guest)</option>
              {customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.loyaltyTier} • {c.points} pts)
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Cart Line Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {posCart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-500 space-y-2">
              <ShoppingCart className="w-10 h-10 stroke-1 text-slate-600" />
              <p className="text-xs leading-relaxed">{getTranslation(language, 'emptyCart')}</p>
            </div>
          ) : (
            posCart.map((item) => (
              <div
                key={item.product.id}
                className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-3 space-y-2 text-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h5 className="font-semibold text-slate-200">{item.product.name}</h5>
                    <div className="text-[11px] text-slate-400">
                      {settings.currencySymbol}{item.product.sellingPrice.toFixed(2)} each
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    className="text-slate-500 hover:text-rose-400 p-1"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center justify-between pt-1 border-t border-slate-800/40">
                  {/* Quantity controls */}
                  <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-lg p-0.5">
                    <button
                      onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                      className="p-1 text-slate-400 hover:text-white rounded"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-7 text-center font-bold text-white text-xs">{item.quantity}</span>
                    <button
                      onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                      className="p-1 text-slate-400 hover:text-white rounded"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  {/* Item Total */}
                  <div className="text-right">
                    <div className="font-bold text-emerald-400 text-xs">
                      {settings.currencySymbol}
                      {(item.product.sellingPrice * item.quantity * (1 - item.discountPercentage / 100)).toFixed(2)}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Cart Bottom Summary & Checkout Button */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/60 space-y-3 shrink-0">
          <div className="space-y-1 text-xs">
            <div className="flex justify-between text-slate-400">
              <span>{getTranslation(language, 'subtotal')}</span>
              <span>{settings.currencySymbol}{cartSubtotal.toFixed(2)}</span>
            </div>
            {cartDiscount > 0 && (
              <div className="flex justify-between text-amber-400">
                <span>{getTranslation(language, 'discount')}</span>
                <span>-{settings.currencySymbol}{cartDiscount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-slate-400">
              <span>{getTranslation(language, 'tax')} ({settings.taxRate}%)</span>
              <span>{settings.currencySymbol}{cartTax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-extrabold text-white text-base pt-2 border-t border-slate-800">
              <span>{getTranslation(language, 'total')}</span>
              <span className="text-emerald-400">{settings.currencySymbol}{cartGrandTotal.toFixed(2)}</span>
            </div>
          </div>

          <button
            onClick={handleStartPayment}
            disabled={posCart.length === 0}
            className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-sm rounded-xl transition shadow-lg shadow-emerald-600/25 flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <CreditCard className="w-4 h-4" />
            <span>{getTranslation(language, 'payNow')} ({settings.currencySymbol}{cartGrandTotal.toFixed(2)})</span>
          </button>
        </div>
      </div>

      {/* PAYMENT TERMINAL SIMULATION MODAL */}
      {isPaymentModalOpen && (
        <div className="fixed inset-0 z-[999] bg-black/70 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden flex flex-col">
            {/* Modal Header */}
            <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <h3 className="font-bold text-white text-sm">{getTranslation(language, 'paymentTitle')}</h3>
              </div>
              <button
                onClick={() => setIsPaymentModalOpen(false)}
                className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-5">
              {paymentStep === 'select' && (
                <div className="space-y-4 text-xs">
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center">
                    <div className="text-slate-400 mb-1">Total Due</div>
                    <div className="text-3xl font-extrabold text-emerald-400">
                      {settings.currencySymbol}{cartGrandTotal.toFixed(2)}
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-400 font-semibold mb-2">
                      {getTranslation(language, 'selectPaymentMethod')}
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        onClick={() => setPaymentMethod('card')}
                        className={`p-3 rounded-xl border flex items-center gap-2.5 transition text-left ${
                          paymentMethod === 'card'
                            ? 'bg-blue-600/20 border-blue-500 text-white font-semibold'
                            : 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                        }`}
                      >
                        <CreditCard className="w-4 h-4 text-blue-400" />
                        <span>{getTranslation(language, 'card')}</span>
                      </button>

                      <button
                        onClick={() => setPaymentMethod('cash')}
                        className={`p-3 rounded-xl border flex items-center gap-2.5 transition text-left ${
                          paymentMethod === 'cash'
                            ? 'bg-emerald-600/20 border-emerald-500 text-white font-semibold'
                            : 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                        }`}
                      >
                        <Banknote className="w-4 h-4 text-emerald-400" />
                        <span>{getTranslation(language, 'cash')}</span>
                      </button>

                      <button
                        onClick={() => setPaymentMethod('visa')}
                        className={`p-3 rounded-xl border flex items-center gap-2.5 transition text-left ${
                          paymentMethod === 'visa'
                            ? 'bg-purple-600/20 border-purple-500 text-white font-semibold'
                            : 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                        }`}
                      >
                        <CreditCard className="w-4 h-4 text-purple-400" />
                        <span>{getTranslation(language, 'visa')}</span>
                      </button>

                      <button
                        onClick={() => setPaymentMethod('crypto')}
                        className={`p-3 rounded-xl border flex items-center gap-2.5 transition text-left ${
                          paymentMethod === 'crypto'
                            ? 'bg-amber-600/20 border-amber-500 text-white font-semibold'
                            : 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                        }`}
                      >
                        <Sparkles className="w-4 h-4 text-amber-400" />
                        <span>{getTranslation(language, 'crypto')}</span>
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={handleConfirmPayment}
                    className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2"
                  >
                    <span>Confirm & Charge Terminal</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {paymentStep === 'processing' && (
                <div className="py-8 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-14 h-14 rounded-full border-4 border-blue-500/20 border-t-blue-500 animate-spin flex items-center justify-center" />
                  <div>
                    <h4 className="font-bold text-white text-sm mb-1">{getTranslation(language, 'processingPayment')}</h4>
                    <p className="text-xs text-slate-400">Communicating with hardware terminal node...</p>
                  </div>
                </div>
              )}

              {paymentStep === 'approved' && completedSale && (
                <div className="py-4 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center animate-bounce">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>

                  <div>
                    <h4 className="font-extrabold text-white text-base">{getTranslation(language, 'paymentApproved')}</h4>
                    <p className="text-xs text-slate-400 mt-1">
                      Invoice #{completedSale.invoiceNumber} • Paid via {completedSale.paymentMethod.toUpperCase()}
                    </p>
                  </div>

                  <div className="w-full bg-slate-950 p-3 rounded-xl border border-slate-800 text-left text-xs font-mono space-y-1 text-slate-300">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Transaction ID:</span>
                      <span>TXN-{Date.now().toString().slice(-6)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Total Charged:</span>
                      <span className="text-emerald-400 font-bold">{settings.currencySymbol}{completedSale.total.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 w-full pt-2">
                    <button
                      onClick={() => {
                        window.print();
                      }}
                      className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl transition flex items-center justify-center gap-2"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>{getTranslation(language, 'print')}</span>
                    </button>
                    <button
                      onClick={() => setIsPaymentModalOpen(false)}
                      className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl transition"
                    >
                      Done & Next Sale
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
