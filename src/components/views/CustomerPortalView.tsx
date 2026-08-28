import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Smartphone, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { Product } from '../../types';

export const CustomerPortalView: React.FC = () => {
  const { products, settings, addToast } = useApp();

  const [portalCart, setPortalCart] = useState<{ product: Product; qty: number }[]>([]);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleAddPortalCart = (p: Product) => {
    setPortalCart((prev) => {
      const exist = prev.find((item) => item.product.id === p.id);
      if (exist) {
        return prev.map((item) => item.product.id === p.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { product: p, qty: 1 }];
    });
    addToast('Customer App', `${p.name} added to mobile order.`, 'info');
  };

  const totalCart = portalCart.reduce((sum, item) => sum + (item.product.sellingPrice * item.qty), 0);

  const handleCheckoutSelf = () => {
    setOrderPlaced(true);
  };

  return (
    <div className="space-y-6 pb-12">
      <div>
        <h1 className="text-xl font-extrabold text-white flex items-center gap-2">
          <Smartphone className="w-5 h-5 text-indigo-400" />
          <span>Customer Self-Service Mobile Web Portal</span>
        </h1>
        <p className="text-xs text-slate-400">
          Simulated smartphone experience when customers scan table/shelf QR codes.
        </p>
      </div>

      {/* Mobile Frame Simulation */}
      <div className="max-w-sm mx-auto bg-slate-900 border-4 border-slate-800 rounded-[36px] overflow-hidden shadow-2xl p-4 space-y-4 text-xs">
        {/* Mobile Header Bar */}
        <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 flex items-center justify-between text-slate-200">
          <div>
            <span className="font-extrabold text-white text-xs block">{settings.storeName}</span>
            <span className="text-[10px] text-emerald-400">Self-Order Table #04</span>
          </div>
          <ShoppingBag className="w-4 h-4 text-indigo-400" />
        </div>

        {orderPlaced ? (
          <div className="py-12 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
            <h3 className="font-bold text-white text-sm">Self-Order Placed!</h3>
            <p className="text-slate-400 text-[11px]">Kitchen and POS terminal notified. Thank you!</p>
            <button
              onClick={() => {
                setPortalCart([]);
                setOrderPlaced(false);
              }}
              className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold"
            >
              Order Again
            </button>
          </div>
        ) : (
          <>
            {/* Catalog Grid */}
            <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
              {products.slice(0, 5).map((p) => (
                <div key={p.id} className="p-2.5 bg-slate-950 rounded-xl border border-slate-800 flex justify-between items-center">
                  <div>
                    <div className="font-semibold text-slate-100">{p.name}</div>
                    <div className="text-[10px] text-emerald-400 font-bold">${p.sellingPrice.toFixed(2)}</div>
                    {p.allergens && (
                      <div className="text-[9px] text-slate-500">Allergens: {p.allergens}</div>
                    )}
                  </div>

                  <button
                    onClick={() => handleAddPortalCart(p)}
                    className="px-2.5 py-1 bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-bold rounded-lg"
                  >
                    + Add
                  </button>
                </div>
              ))}
            </div>

            {/* Mobile Cart Footer */}
            {portalCart.length > 0 && (
              <div className="pt-3 border-t border-slate-800 space-y-2">
                <div className="flex justify-between font-bold text-white">
                  <span>Self Order Total:</span>
                  <span className="text-emerald-400">${totalCart.toFixed(2)}</span>
                </div>
                <button
                  onClick={handleCheckoutSelf}
                  className="w-full py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold rounded-xl text-xs shadow-lg"
                >
                  Pay & Submit Order
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
