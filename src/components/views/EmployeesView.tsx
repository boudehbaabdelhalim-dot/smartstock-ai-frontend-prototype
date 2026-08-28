import React from 'react';
import { useApp } from '../../context/AppContext';
import { UserCheck, ShieldCheck, Phone, Mail } from 'lucide-react';
import { UserRole } from '../../types';

export const EmployeesView: React.FC = () => {
  const { employees, settings, updateSettings, addToast } = useApp();

  const handleSwitchRole = (role: UserRole) => {
    updateSettings({ currentUserRole: role });
    addToast('Role Switched', `Active user role changed to ${role.toUpperCase()}`, 'info');
  };

  const permissionsMatrix: { permission: string; admin: boolean; manager: boolean; cashier: boolean; accountant: boolean; warehouse: boolean }[] = [
    { permission: 'View POS & Sales Terminal', admin: true, manager: true, cashier: true, accountant: false, warehouse: false },
    { permission: 'Apply Special Cart Discounts', admin: true, manager: true, cashier: false, accountant: false, warehouse: false },
    { permission: 'Process Customer Refunds & Returns', admin: true, manager: true, cashier: false, accountant: false, warehouse: false },
    { permission: 'Manage Products & Pricing', admin: true, manager: true, cashier: false, accountant: false, warehouse: false },
    { permission: 'Approve Purchase Orders & Expenses', admin: true, manager: true, cashier: false, accountant: true, warehouse: false },
    { permission: 'View P&L & Accounting Reports', admin: true, manager: true, cashier: false, accountant: true, warehouse: false },
    { permission: 'Inter-Warehouse Stock Dispatches', admin: true, manager: true, cashier: false, accountant: false, warehouse: true },
    { permission: 'Manage Users & Security Settings', admin: true, manager: false, cashier: false, accountant: false, warehouse: false },
  ];

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-white flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-blue-400" />
            <span>Staff Directory & Role-Based Permissions</span>
          </h1>
          <p className="text-xs text-slate-400">
            Employee performance metrics, shift sales telemetry & security access controls.
          </p>
        </div>

        {/* Active Role Switcher Simulation */}
        <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 p-2 rounded-xl text-xs">
          <span className="text-slate-400 font-semibold">Test Active Role:</span>
          <select
            value={settings.currentUserRole}
            onChange={(e) => handleSwitchRole(e.target.value as UserRole)}
            className="bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1 text-blue-400 font-bold focus:outline-none"
          >
            <option value="admin">Admin</option>
            <option value="manager">Manager</option>
            <option value="cashier">Cashier</option>
            <option value="accountant">Accountant</option>
            <option value="warehouse">Warehouse</option>
          </select>
        </div>
      </div>

      {/* Employees Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {employees.map((emp) => (
          <div key={emp.id} className="card-luxury p-4 rounded-2xl space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white font-bold text-sm shadow">
                {emp.name[0]}
              </div>
              <div>
                <h3 className="font-bold text-white text-sm">{emp.name}</h3>
                <span className="px-2 py-0.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded text-[10px] font-mono font-bold uppercase">
                  {emp.role}
                </span>
              </div>
            </div>

            <div className="space-y-1 text-xs text-slate-400">
              <div className="flex items-center gap-1.5"><Phone className="w-3 h-3 text-slate-500" /> {emp.phone}</div>
              <div className="flex items-center gap-1.5"><Mail className="w-3 h-3 text-slate-500" /> {emp.email}</div>
            </div>

            <div className="pt-2 border-t border-slate-800 space-y-1 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Performance Score:</span>
                <span className="font-bold text-emerald-400">{emp.performanceScore}/100</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Total Revenue Shift:</span>
                <span className="font-bold text-white">${emp.totalRevenueGenerated.toLocaleString()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Security Permissions Matrix */}
      <div className="card-luxury rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-slate-800 font-bold text-white text-sm flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Role-Based Access Control (RBAC) Permissions Matrix</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-950/60 border-b border-slate-800 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-3 px-4">System Permission Action</th>
                <th className="py-3 px-4 text-center">Admin</th>
                <th className="py-3 px-4 text-center">Manager</th>
                <th className="py-3 px-4 text-center">Cashier</th>
                <th className="py-3 px-4 text-center">Accountant</th>
                <th className="py-3 px-4 text-center">Warehouse</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {permissionsMatrix.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-800/40 transition">
                  <td className="py-2.5 px-4 font-semibold text-slate-200">{item.permission}</td>
                  <td className="py-2.5 px-4 text-center font-bold text-emerald-400">{item.admin ? '✓' : '—'}</td>
                  <td className="py-2.5 px-4 text-center font-bold text-emerald-400">{item.manager ? '✓' : '—'}</td>
                  <td className="py-2.5 px-4 text-center font-bold text-emerald-400">{item.cashier ? '✓' : '—'}</td>
                  <td className="py-2.5 px-4 text-center font-bold text-emerald-400">{item.accountant ? '✓' : '—'}</td>
                  <td className="py-2.5 px-4 text-center font-bold text-emerald-400">{item.warehouse ? '✓' : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
