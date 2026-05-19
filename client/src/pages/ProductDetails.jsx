import React, { useState } from 'react';
import { ArrowLeft, ShoppingCart, Star, ShieldCheck, Truck, Heart, Share2, Info, ChevronRight, Zap, Leaf } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductDetails = ({ product, farmers, setActiveTab }) => {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  
  if (!product) return null;
  const pId = product._id || product.id;
  const farmer = (farmers && farmers.find(f => (f._id || f.id) === product.farmerId)) || { name: 'Local Farmer', location: 'Green Valley', rating: 4.8, reviews: 250, description: 'Dedicated to providing the freshest organic produce directly to your home.' };

  return (
    <div className="animate-in fade-in zoom-in-95 duration-700">
      <button 
        onClick={() => setActiveTab('listing')}
        className="mb-12 group flex items-center gap-4 text-slate-400 font-black text-xs uppercase tracking-[0.3em] hover:text-emerald-600 transition-all"
      >
        <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-emerald-50 transition-colors">
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> 
        </div>
        Back to Market
      </button>

      <div className="grid grid-cols-12 gap-16">
        {/* Images Perspective */}
        <div className="col-span-12 lg:col-span-6">
           <div className="space-y-6 sticky top-36">
              <div className="bg-white rounded-[4rem] p-12 border border-slate-100 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-emerald-100/30 via-transparent to-transparent"></div>
                <img 
                  src={`https://images.unsplash.com/photo-${pId === 'p1' ? '1560806887-1e4cd0b6bcdb' : pId === 'p2' ? '1631558556813-f620e5445214' : pId === 'p3' ? '1518977676601-b53f82aba655' : '1518843875459-f738682238a6'}?auto=format&fit=crop&q=80&w=800`} 
                  className="w-full aspect-square object-cover rounded-[3rem] shadow-2xl group-hover:scale-105 transition-transform duration-1000" 
                  alt={product.name} 
                />
                
                <div className="absolute top-12 right-12 flex flex-col gap-5">
                   <button className="w-14 h-14 bg-white/90 backdrop-blur rounded-2xl shadow-2xl text-slate-400 hover:text-rose-500 hover:scale-110 transition-all flex items-center justify-center border border-white"><Heart size={24} /></button>
                   <button className="w-14 h-14 bg-white/90 backdrop-blur rounded-2xl shadow-2xl text-slate-400 hover:text-emerald-600 hover:scale-110 transition-all flex items-center justify-center border border-white"><Share2 size={24} /></button>
                </div>

                <div className="absolute bottom-12 left-12">
                   <div className="bg-emerald-600 text-white px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.3em] shadow-2xl shadow-emerald-900/40 border border-emerald-400">
                     Verified Harvest
                   </div>
                </div>
              </div>
              
              <div className="grid grid-cols-4 gap-4 px-4 text-center">
                 {[1,2,3,4].map(i => (
                   <div key={i} className="aspect-square bg-white border border-slate-100 rounded-3xl overflow-hidden cursor-pointer hover:border-emerald-400 transition-all p-2 bg-slate-50">
                      <div className="w-full h-full bg-slate-100 rounded-2xl"></div>
                   </div>
                 ))}
              </div>
           </div>
        </div>

        {/* Content Refined */}
        <div className="col-span-12 lg:col-span-6 space-y-12">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
               <div className="bg-emerald-50 text-emerald-700 px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border border-emerald-100 flex items-center gap-2">
                 <Leaf size={14} /> 100% Organic
               </div>
               <div className="bg-blue-50 text-blue-700 px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-[0.3em] border border-blue-100">
                 {product.category}
               </div>
            </div>
            
            <h1 className="text-7xl font-black text-slate-900 leading-[0.9] tracking-tighter">
              {product.name}
            </h1>
            
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2 bg-amber-50 px-5 py-2.5 rounded-2xl border border-amber-100">
                 <div className="flex items-center gap-1">
                   {[1, 2, 3, 4, 5].map(s => (
                     <Star key={s} size={16} className={s <= Math.round(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-200'} />
                   ))}
                 </div>
                 <span className="text-sm font-black text-amber-800 ml-2">{product.rating}</span>
                 <span className="text-xs font-bold text-amber-600/60 ml-1 uppercase tracking-widest">(120 Reviews)</span>
              </div>
              <div className="flex items-center gap-3 text-emerald-600 font-black text-[10px] uppercase tracking-[0.2em]">
                <Zap size={18} fill="currentColor" /> Fast Harvest Dispatch
              </div>
            </div>
          </div>

          <div className="space-y-8 bg-slate-50/50 p-10 rounded-[3.5rem] border border-slate-100">
             <div className="flex justify-between items-baseline">
                <p className="text-7xl font-black text-slate-900 tracking-tighter italic">
                  ₹{product.price}
                  <span className="text-xl text-slate-400 font-black not-italic ml-4 uppercase tracking-[0.2em]">/ kg</span>
                </p>
                <div className="text-right">
                   <p className="text-[10px] font-black text-red-500 uppercase tracking-widest mb-1">In Stock</p>
                   <p className="text-xs font-bold text-slate-400 tracking-widest uppercase">24kg Available</p>
                </div>
             </div>
             <p className="text-slate-500 text-lg leading-relaxed font-medium max-w-xl uppercase tracking-widest text-[13px] opacity-80">
               {product.description}
             </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="flex items-center gap-4 bg-white border-2 border-slate-100 p-2.5 rounded-[2rem] shadow-sm">
               <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-14 h-14 flex items-center justify-center text-3xl font-black hover:bg-slate-50 rounded-[1.5rem] transition-all active:scale-90"
               >-</button>
               <span className="w-16 text-center text-2xl font-black">{quantity}</span>
               <button 
                onClick={() => setQuantity(quantity + 1)}
                className="w-14 h-14 flex items-center justify-center text-3xl font-black hover:bg-slate-50 rounded-[1.5rem] transition-all active:scale-90"
               >+</button>
            </div>
            <button 
              onClick={() => {
                for(let i=0; i<quantity; i++) addToCart(product);
                setActiveTab('listing');
              }}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-6 rounded-[2.5rem] font-black text-xl shadow-[0_20px_50px_rgba(5,150,105,0.3)] flex items-center justify-center gap-6 transition-all hover:-translate-y-1 active:scale-[0.98] uppercase tracking-[0.2em]"
            >
              <ShoppingCart size={28} strokeWidth={2.5} /> ADD TO BASKET
            </button>
          </div>

          {/* Farmer Card */}
          <div className="bg-white rounded-[4rem] p-12 border border-slate-100 shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-12">
                 <Info size={24} className="text-slate-100 group-hover:text-emerald-100 transition-colors" />
              </div>
              <div className="relative z-10 space-y-10">
                 <div className="flex items-center gap-10">
                    <div className="w-32 h-32 rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-slate-50 shrink-0 transform -rotate-3 group-hover:rotate-0 transition-transform">
                      <img src={`https://ui-avatars.com/api/?name=${farmer.name}&background=15803D&color=fff&size=128`} className="w-full h-full object-cover" alt="farmer" />
                    </div>
                    <div className="space-y-4">
                      <h4 className="text-4xl font-black text-slate-800 tracking-tighter uppercase leading-none">{farmer.name}</h4>
                      <div className="flex flex-col gap-2">
                         <p className="text-emerald-600 font-black text-[10px] uppercase tracking-widest flex items-center gap-2">
                           <ShieldCheck size={14} /> Verified Professional Farmer
                         </p>
                         <p className="text-slate-400 font-bold text-xs uppercase tracking-[0.2em]">{farmer.location} Hub</p>
                      </div>
                    </div>
                 </div>
                 <div className="grid grid-cols-2 gap-8 border-t border-slate-50 pt-10">
                    <div>
                       <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-3">Farmer Trust Score</p>
                       <div className="flex items-center gap-3">
                          <Star size={20} className="fill-amber-400 text-amber-400" />
                          <span className="text-2xl font-black text-slate-800">{farmer.rating}</span>
                          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">/ 5.0</span>
                       </div>
                    </div>
                    <div>
                       <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-3">Community Vouched</p>
                       <p className="text-2xl font-black text-slate-800">{farmer.reviews}<span className="text-xs text-slate-400 font-bold ml-2 uppercase">Reviews</span></p>
                    </div>
                 </div>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
