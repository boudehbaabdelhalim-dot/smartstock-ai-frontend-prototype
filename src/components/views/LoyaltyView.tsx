import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Award, Gift, Sparkles } from 'lucide-react';

export const LoyaltyView: React.FC = () => {
  const { customers, addLoyaltyPoints, settings } = useApp();

  const [selectedCustId, setSelectedCustId] = useState(customers[0]?.id || '');
  const [ptsInput, setPtsInput] = useState('50');

  const handleBonusSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCustId) return;
    const pts = parseInt(ptsInput) || 0;
    if (pts > 0) {
      addLoyaltyPoints(selectedCustId, pts);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <div>
        <h1 className="text-xl font-extrabold text-white flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-400" />
          <span>Loyalty & VIP Rewards Engine</span>
        </h1>
        <p className="text-xs text-slate-400">
          Automated customer points calculation, rewards tiers & bonus perks.
        </p>
      </div>

      {/* Rules & Configuration Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card-luxury p-4 rounded-2xl">
          <span className="text-xs text-slate-400">Earn Rate Configuration</span>
          <div className="mt-2 text-lg font-bold text-white flex items-center gap-2">
            <span>1 Point per {settings.currencySymbol}{settings.pointsRate} spent</span>
          </div>
          <span className="text-[11px] text-emerald-400 font-semibold">Auto-calculated at POS checkout</span>
        </div>

        <div className="card-luxury p-4 rounded-2xl">
          <span className="text-xs text-slate-400">Redemption Value</span>
          <div className="mt-2 text-lg font-bold text-amber-400">
            1 Point = {settings.currencySymbol}{settings.pointsValue.toFixed(2)} Discount
          </div>
          <span className="text-[11px] text-slate-400">Redeemable on next sale</span>
        </div>

        <div className="card-luxury p-4 rounded-2xl">
          <span className="text-xs text-slate-400">Active VIP Members</span>
          <div className="mt-2 text-lg font-bold text-purple-400">
            {customers.filter((c) => c.loyaltyTier === 'VIP Platinum' || c.loyaltyTier === 'Gold').length} Members
          </div>
          <span className="text-[11px] text-purple-400 font-semibold">Gold & Platinum tier</span>
        </div>
      </div>

      {/* Manual Bonus Award Form */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
        <h3 className="font-bold text-white text-sm flex items-center gap-2">
          <Gift className="w-4 h-4 text-purple-400" />
          <span>Award Manual Bonus Points</span>
        </h3>

        <form onSubmit={handleBonusSubmit} className="flex flex-wrap items-center gap-3 text-xs">
          <select
            value={selectedCustId}
            onChange={(e) => setSelectedCustId(e.target.value)}
            className="flex-1 min-w-[200px] bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100"
          >
            {customers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.points} pts current • {c.loyaltyTier})
              </option>
            ))}
          </select>

          <input
            type="number"
            value={ptsInput}
            onChange={(e) => setPtsInput(e.target.value)}
            placeholder="Bonus points"
            className="w-32 bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 text-center font-bold"
          />

          <button
            type="submit"
            className="px-5 py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl transition shadow-lg shadow-purple-600/20 flex items-center gap-1.5"
          >
            <Sparkles className="w-4 h-4" />
            <span>Award Bonus Points</span>
          </button>
        </form>
      </div>

      {/* Tier Matrix Table */}
      <div className="card-luxury rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-slate-800 font-bold text-white text-sm">
          Loyalty Tiers Breakdown
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-950/60 border-b border-slate-800 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-3 px-4">Tier Level</th>
                <th className="py-3 px-4">Min Spend Threshold</th>
                <th className="py-3 px-4">Customer Count</th>
                <th className="py-3 px-4">Special Perk</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              <tr>
                <td className="py-3 px-4 font-bold text-slate-400">Bronze</td>
                <td className="py-3 px-4">$0.00</td>
                <td className="py-3 px-4">{customers.filter((c) => c.loyaltyTier === 'Bronze').length}</td>
                <td className="py-3 px-4">Standard 1x points earn rate</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold text-slate-200">Silver</td>
                <td className="py-3 px-4">$200.00</td>
                <td className="py-3 px-4">{customers.filter((c) => c.loyaltyTier === 'Silver').length}</td>
                <td className="py-3 px-4">5% birthday bonus discount</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold text-amber-400">Gold</td>
                <td className="py-3 px-4">$500.00</td>
                <td className="py-3 px-4">{customers.filter((c) => c.loyaltyTier === 'Gold').length}</td>
                <td className="py-3 px-4">1.25x points multiplier + Priority support</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold text-purple-400">VIP Platinum</td>
                <td className="py-3 px-4">$1,500.00</td>
                <td className="py-3 px-4">{customers.filter((c) => c.loyaltyTier === 'VIP Platinum').length}</td>
                <td className="py-3 px-4">1.5x points + Free home express delivery</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
