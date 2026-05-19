import React from 'react';
import { ShoppingBag, DollarSign, Package } from 'lucide-react';

const Dashboard = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100 flex items-center gap-4">
        <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
          <Package size={24} />
        </div>
        <div>
          <p className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Total Products</p>
          <p className="text-2xl font-black text-emerald-900">{stats.totalProducts}</p>
        </div>
      </div>

      <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 flex items-center gap-4">
        <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
          <ShoppingBag size={24} />
        </div>
        <div>
          <p className="text-xs font-bold text-blue-600 uppercase tracking-widest">Total Orders</p>
          <p className="text-2xl font-black text-blue-900">{stats.totalOrders}</p>
        </div>
      </div>

      <div className="bg-purple-50 p-6 rounded-2xl border border-purple-100 flex items-center gap-4">
        <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center">
          <DollarSign size={24} />
        </div>
        <div>
          <p className="text-xs font-bold text-purple-600 uppercase tracking-widest">Total Earnings</p>
          <p className="text-2xl font-black text-purple-900">₹{stats.totalEarnings}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
