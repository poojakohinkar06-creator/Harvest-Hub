import React from 'react';
import { ShoppingBag, DollarSign, Package, Users, TrendingUp, ChevronRight, MessageSquare, Star, Bell } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', sales: 4000 },
  { name: 'Tue', sales: 3000 },
  { name: 'Wed', sales: 2000 },
  { name: 'Thu', sales: 2780 },
  { name: 'Fri', sales: 1890 },
  { name: 'Sat', sales: 2390 },
  { name: 'Sun', sales: 3490 },
];

const FarmerDashboardPage = ({ stats, orders }) => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-black text-slate-900">Dashboard</h1>
          <p className="text-slate-400 font-bold text-sm tracking-widest mt-1">WELCOME BACK, RAMESH FARM</p>
        </div>
        <div className="flex gap-4">
           <button className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 text-slate-400 hover:text-emerald-600 transition-all"><Bell size={20} /></button>
           <button className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 text-slate-400 hover:text-emerald-600 transition-all"><MessageSquare size={20} /></button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
        {[
          { label: 'Total Products', value: stats.totalProducts, icon: Package, color: 'text-emerald-600 bg-emerald-50', change: '+12%' },
          { label: 'Total Orders', value: stats.totalOrders, icon: ShoppingBag, color: 'text-blue-600 bg-blue-50', change: '+8%' },
          { label: 'Total Earnings', value: `₹${stats.totalEarnings}`, icon: DollarSign, color: 'text-purple-600 bg-purple-50', change: '+15%' },
          { label: 'Total Customers', value: '128', icon: Users, color: 'text-amber-600 bg-amber-50', change: '+10%' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-md transition-all">
            <div className="flex justify-between items-start mb-6">
               <div className={`${stat.color} p-4 rounded-2xl`}>
                 <stat.icon size={28} />
               </div>
               <span className="text-[10px] font-black bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full uppercase tracking-widest">{stat.change}</span>
            </div>
            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-[0.2em] mb-2">{stat.label}</h4>
            <p className="text-4xl font-black text-slate-900">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Earnings Chart */}
        <div className="col-span-12 lg:col-span-8 bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm">
           <div className="flex justify-between items-center mb-10">
             <h3 className="text-2xl font-black text-slate-800">Earnings Overview</h3>
             <select className="bg-slate-50 border-none rounded-xl px-4 py-2 font-bold text-xs text-slate-400 outline-none">
                <option>WEEKLY</option>
                <option>MONTHLY</option>
             </select>
           </div>
           <div className="h-[400px] w-full">
             <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={data}>
                 <defs>
                   <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#15803D" stopOpacity={0.3}/>
                     <stop offset="95%" stopColor="#15803D" stopOpacity={0}/>
                   </linearGradient>
                 </defs>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                 <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12, fontWeight: 700}} dy={10} />
                 <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12, fontWeight: 700}} />
                 <Tooltip 
                   contentStyle={{borderRadius: '20px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.1)'}}
                   cursor={{stroke: '#15803D', strokeWidth: 2}}
                 />
                 <Area type="monotone" dataKey="sales" stroke="#15803D" strokeWidth={4} fillOpacity={1} fill="url(#colorSales)" />
               </AreaChart>
             </ResponsiveContainer>
           </div>
        </div>

        {/* Recent Reviews or something */}
        <div className="col-span-12 lg:col-span-4 bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm space-y-8">
           <div className="flex justify-between items-center border-b border-slate-50 pb-6">
              <h3 className="text-2xl font-black text-slate-800">Recent Notifications</h3>
              <button className="text-[#15803D] font-black text-[10px] uppercase tracking-widest hover:underline">View All</button>
           </div>
           
           <div className="space-y-6">
              {[
                { name: 'Rahul Shinde', text: 'Great quality products. Very fresh and organic!', rating: 5 },
                { name: 'Sneha Patil', text: 'Fresh and tasty. Will order again!', rating: 4 },
                { name: 'Amit Kumar', text: 'Best oranges I had in a long time!', rating: 5 },
              ].map((rev, i) => (
                <div key={i} className="flex gap-4 items-start group cursor-pointer hover:bg-slate-50 p-2 -m-2 rounded-2xl transition-all">
                  <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center font-black text-emerald-700 shadow-sm shrink-0 uppercase">{rev.name[0]}</div>
                  <div>
                    <h5 className="font-bold text-slate-800 text-sm">{rev.name}</h5>
                    <div className="flex items-center gap-1 my-1">
                       {[1,2,3,4,5].map(s => <Star key={s} size={10} className={s <= rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'} />)}
                    </div>
                    <p className="text-xs text-slate-400 font-medium italic">"{rev.text}"</p>
                  </div>
                </div>
              ))}
           </div>

           <div className="pt-6 border-t border-slate-50">
              <h3 className="text-xl font-black text-slate-800 mb-6">Recent Orders</h3>
              <div className="space-y-3">
                 {orders.slice(0, 3).map((o) => (
                   <div key={o._id || o.id} className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-emerald-200 transition-all">
                     <div>
                       <p className="font-black text-xs text-slate-700">#{o._id || o.id}</p>
                       <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{o.productName}</p>
                     </div>
                     <span className="bg-emerald-800 text-white text-[8px] px-3 py-1 rounded-full font-black uppercase tracking-[0.1em]">₹{o.totalPrice}</span>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default FarmerDashboardPage;
