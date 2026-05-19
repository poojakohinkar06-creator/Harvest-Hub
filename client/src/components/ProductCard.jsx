import React from 'react';
import { motion } from 'motion/react';
import { Star, ShoppingCart, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ProductCard({ p, index, setSelectedProduct, setActiveTab }) {
  const { addToCart } = useCart();
  const pId = p._id || p.id;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-white rounded-[2.5rem] p-5 border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all group relative overflow-hidden"
    >
      {/* Discount Badge */}
      <div className="absolute top-8 left-8 z-10 bg-red-500 text-white text-[10px] font-black px-4 py-1.5 rounded-full shadow-lg shadow-red-500/20 uppercase tracking-widest">
        -15% OFF
      </div>

      <div 
        className="relative aspect-square rounded-[2rem] bg-slate-50 overflow-hidden mb-6 cursor-pointer"
        onClick={() => {
          setSelectedProduct(p);
          setActiveTab('details');
        }}
      >
        <img 
          src={`https://images.unsplash.com/photo-${pId === 'p1' ? '1560806887-1e4cd0b6bcdb' : pId === 'p2' ? '1631558556813-f620e5445214' : pId === 'p3' ? '1518977676601-b53f82aba655' : pId === 'p4' ? '1518843875459-f738682238a6' : pId === 'p5' ? '1449333256619-d22528d2977e' : pId === 'p6' ? '1586201375761-83865001e31c' : pId === 'p7' ? '1518977676601-b53f82aba655' : pId === 'p8' ? '1631558556813-f620e5445214' : '1518843875459-f738682238a6'}?auto=format&fit=crop&q=80&w=400`} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out" 
          alt={p.name} 
        />
        
        {/* Quick Overlay */}
        <div className="absolute inset-0 bg-emerald-950/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
           <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-emerald-900 shadow-2xl scale-50 group-hover:scale-100 transition-transform">
              <Eye size={24} />
           </div>
        </div>
      </div>

      <div className="px-2">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-black text-slate-800 text-xl tracking-tight leading-none group-hover:text-emerald-700 transition-colors">{p.name}</h3>
            <p className="text-[10px] text-emerald-600 font-black uppercase tracking-widest mt-2">{p.category}</p>
          </div>
          <div className="text-right">
             <p className="font-black text-2xl text-slate-900 leading-none">₹{p.price}</p>
             <p className="text-[10px] text-slate-400 font-bold mt-1.5 uppercase">per / kg</p>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-8 bg-slate-50 w-fit px-3 py-1.5 rounded-xl">
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map(s => (
              <Star key={s} size={10} className={s <= Math.round(p.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-200'} />
            ))}
          </div>
          <span className="text-[10px] font-black text-slate-500">{p.rating} Reviews</span>
        </div>

        <button 
          onClick={(e) => {
            e.stopPropagation();
            addToCart(p);
          }}
          className="w-full py-5 bg-slate-50 text-slate-900 hover:bg-emerald-600 hover:text-white hover:shadow-xl hover:shadow-emerald-900/20 rounded-3xl font-black text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 active:scale-95 group/btn"
        >
          <ShoppingCart size={18} className="group-hover/btn:translate-x-1 transition-transform" /> 
          ADD TO CART
        </button>
      </div>
    </motion.div>
  );
}
