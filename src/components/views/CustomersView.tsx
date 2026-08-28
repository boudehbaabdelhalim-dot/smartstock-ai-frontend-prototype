import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { getTranslation } from '../../utils/i18n';
import { Users, Plus, Award, Eye, Trash2, X, Phone, Mail, MapPin } from 'lucide-react';
import { Customer } from '../../types';

export const CustomersView: React.FC = () => {
  const { customers, sales, createCustomer, updateCustomer, deleteCustomer, settings, language } = useApp();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCust, setEditingCust] = useState<Customer | null>(null);
  const [viewCust, setViewCust] = useState<Customer | null>(null);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');

  const handleOpenAdd = () => {
    setName('');
    setPhone('');
    setEmail('');
    setAddress('');
    setEditingCust(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (c: Customer) => {
    setName(c.name);
    setPhone(c.phone);
    setEmail(c.email);
    setAddress(c.address);
    setEditingCust(c);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;

    if (editingCust) {
      updateCustomer({
        ...editingCust,
        name,
        phone,
        email,
        address,
      });
    } else {
      createCustomer({
        name,
        phone: phone || '+213 550 00 00 00',
        email: email || 'customer@example.com',
        address: address || 'Algiers',
      });
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-white flex items-center gap-2">
            <Users className="w-5 h-5 text-purple-400" />
            <span>Customer CRM Directory ({customers.length})</span>
          </h1>
          <p className="text-xs text-slate-400">
            Track customer spend, loyalty levels, order timeline & contact info.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs rounded-xl transition shadow-lg shadow-purple-600/20 flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>{getTranslation(language, 'newCustomer')}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {customers.map((c) => (
          <div key={c.id} className="card-luxury p-5 rounded-2xl space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-bold text-white text-base">{c.name}</h3>
                <span className="inline-block px-2.5 py-0.5 mt-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 rounded-full text-[10px] font-bold">
                  <Award className="w-3 h-3 inline mr-1" /> {c.loyaltyTier}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setViewCust(c)}
                  className="p-1.5 text-slate-400 hover:text-white bg-slate-800 rounded-lg hover:bg-slate-700 transition"
                >
                  <Eye className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => deleteCustomer(c.id)}
                  className="p-1.5 text-slate-400 hover:text-rose-400 bg-slate-800 rounded-lg hover:bg-slate-700 transition"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="space-y-1.5 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-slate-400" /> <span>{c.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-slate-400" /> <span>{c.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-slate-400" /> <span>{c.address}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 grid grid-cols-2 gap-2 text-xs">
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                <div className="text-slate-500 text-[10px]">Total Spent</div>
                <div className="font-bold text-emerald-400">{settings.currencySymbol}{c.totalSpent.toFixed(2)}</div>
              </div>
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                <div className="text-slate-500 text-[10px]">Loyalty Points</div>
                <div className="font-bold text-purple-400">{c.points} pts</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CUSTOMER DETAIL DRAWER */}
      {viewCust && (
        <div className="fixed inset-0 z-[999] bg-black/60 backdrop-blur-sm flex justify-end animate-in fade-in">
          <div className="bg-slate-900 border-l border-slate-800 w-full max-w-md h-full p-6 flex flex-col justify-between overflow-y-auto space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <h3 className="font-bold text-white text-lg">{viewCust.name}</h3>
                  <span className="text-xs text-purple-400 font-semibold">{viewCust.loyaltyTier} Member</span>
                </div>
                <button onClick={() => setViewCust(null)} className="p-1 text-slate-400 hover:text-white rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Total Lifetime Spent:</span>
                  <span className="font-bold text-emerald-400">{settings.currencySymbol}{viewCust.totalSpent.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Loyalty Points Balance:</span>
                  <span className="font-bold text-purple-400">{viewCust.points} pts</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Last Visit:</span>
                  <span className="text-slate-200">{viewCust.lastVisit}</span>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-slate-200 text-xs">Purchase History Timeline</h4>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {sales.filter((s) => s.customerId === viewCust.id).map((s) => (
                    <div key={s.id} className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs flex justify-between items-center">
                      <div>
                        <div className="font-mono text-slate-200">{s.invoiceNumber}</div>
                        <div className="text-[10px] text-slate-400">{s.timestamp}</div>
                      </div>
                      <div className="font-bold text-emerald-400">
                        {settings.currencySymbol}{s.total.toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                handleOpenEdit(viewCust);
                setViewCust(null);
              }}
              className="w-full py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl text-xs"
            >
              Edit Profile
            </button>
          </div>
        </div>
      )}

      {/* ADD / EDIT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[999] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-white text-base">{editingCust ? 'Edit Customer Profile' : 'Register New Customer'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 text-slate-400 hover:text-white rounded-lg">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Full Name *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Kamel Mahmoudi"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Phone Number</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+213 555 12 34 56"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="kamel@example.com"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Address</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Hydra, Algiers"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl">
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl transition">
                  Save Customer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
