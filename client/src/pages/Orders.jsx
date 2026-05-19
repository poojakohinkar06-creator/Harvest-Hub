import React, { useState } from 'react';
import { Package, Truck, CheckCircle, Clock, ChevronRight, Search, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import OrderTracker from '../components/OrderTracker';

const OrdersPage = ({ orders }) => {
  const [activeFilter, setActiveFilter] = useState('All');
  
  const filtered = orders.filter((o) => 
    activeFilter === 'All' || o.status === activeFilter
  ).sort((a, b) => new Date(b.placedAt).getTime() - new Date(a.placedAt).getTime());

  const filters = ['All', 'Placed', 'Shipped', 'Delivered'];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto pb-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
           <h1 className="text-4xl font-black text-slate-900 mb-2">My Orders</h1>
           <p className="text-slate-400 font-bold text-sm tracking-widest uppercase">TRACK AND MANAGE YOUR FRESH PRODUCE</p>
        </div>
        <div className="flex bg-white p-1.5 rounded-2xl shadow-sm border border-slate-100 w-full md:w-auto">
          {filters.map(filter => (
            <button 
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeFilter === filter ? 'bg-[#15803D] text-white shadow-xl shadow-emerald-900/20' : 'text-slate-400 hover:text-emerald-600'}`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-8">
        <AnimatePresence mode="popLayout">
          {filtered.length > 0 ? filtered.map((order, i) => (
            <motion.div 
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: i * 0.1 }}
              key={order._id || order.id} 
              className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm hover:shadow-xl transition-all"
            >
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10 mb-12">
                <div className="flex gap-8 items-center">
                   <div className="w-24 h-24 bg-slate-50 rounded-3xl flex items-center justify-center border border-slate-100 shrink-0">
                      <img 
                        src={`https://images.unsplash.com/photo-${order.productId === 'p1' ? '1560806887-1e4cd0b6bcdb' : order.productId === 'p7' ? '1518977676601-b53f82aba655' : '1518843875459-f738682238a6'}?auto=format&fit=crop&q=80&w=200`} 
                        className="w-full h-full object-cover rounded-3xl" 
                        alt="prod" 
                      />
                   </div>
                   <div className="space-y-3">
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-600">Order ID: #{order._id || order.id}</p>
                      <h3 className="text-3xl font-black text-slate-800 tracking-tight leading-none">{order.productName} (x{order.quantity})</h3>
                      <p className="text-slate-400 font-bold text-sm">Placed on {new Date(order.placedAt).toLocaleDateString()}</p>
                   </div>
                </div>
                
                <div className="flex flex-col lg:items-end gap-3 w-full lg:w-auto">
                   <p className="text-5xl font-black text-slate-900 italic">₹{order.totalPrice}</p>
                   <div className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest text-center w-full lg:w-fit ${
                      order.status === 'Delivered' ? 'bg-emerald-100 text-emerald-700' : 
                      order.status === 'Shipped' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'
                   }`}>
                     {order.status}
                   </div>
                </div>
              </div>

              <div className="bg-slate-50/50 rounded-[2rem] p-12 border border-slate-100">
                 <div className="max-w-3xl mx-auto">
                    <OrderTracker status={order.status} />
                    <div className="grid grid-cols-3 mt-10 text-center">
                       <div className="space-y-2">
                          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Step 1</p>
                          <p className="font-bold text-xs text-slate-700">Order Confirmed</p>
                          <p className="text-[9px] text-slate-400 font-medium">{new Date(order.placedAt).toLocaleString()}</p>
                       </div>
                       <div className="space-y-2">
                          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Step 2</p>
                          <p className="font-bold text-xs text-slate-700">Out for Delivery</p>
                          <p className="text-[9px] text-slate-400 font-medium">Pending</p>
                       </div>
                       <div className="space-y-2">
                          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Step 3</p>
                          <p className="font-bold text-xs text-slate-700">Arrived at Home</p>
                          <p className="text-[9px] text-slate-400 font-medium">Pending</p>
                       </div>
                    </div>
                 </div>
              </div>

              <div className="flex justify-end gap-6 mt-12 pt-10 border-t border-slate-50">
                 <button className="px-10 py-4 border-2 border-slate-100 font-black text-xs uppercase tracking-widest rounded-2xl text-slate-400 hover:border-emerald-200 transition-all">Cancel Order</button>
                 <button className="px-10 py-4 bg-[#15803D] text-white font-black text-xs uppercase tracking-widest rounded-2xl shadow-xl shadow-emerald-900/10 hover:bg-[#166534] transition-all active:scale-95">Track Details</button>
              </div>
            </motion.div>
          )) : (
            <div className="bg-white rounded-[3rem] p-20 text-center border border-slate-100 shadow-sm border-dashed">
               <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-8 text-slate-200">
                  <Package size={48} />
               </div>
               <h3 className="text-2xl font-black text-slate-800 mb-2">No Orders Found</h3>
               <p className="text-slate-400 font-bold text-sm italic">You haven't placed any orders in this category yet.</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default OrdersPage;
