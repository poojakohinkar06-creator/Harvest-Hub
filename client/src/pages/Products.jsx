import React, { useState } from 'react';
import { SlidersHorizontal, Grid as GridIcon, List, ChevronDown, Star } from 'lucide-react';
import ProductCard from '../components/ProductCard';

const Products = ({ products, setSelectedProduct, setActiveTab, selectedCategory, setSelectedCategory, searchQuery}) => {
  const [priceRange, setPriceRange] = useState(500);
  const [sortOption, setSortOption] = useState('Popular');
  
 const filtered = products.filter(p =>
  (selectedCategory === 'All Categories' || p.category === selectedCategory) &&
  p.price <= priceRange &&
  p.name.toLowerCase().includes(searchQuery.toLowerCase())
);

  return (
    <div className="grid grid-cols-12 gap-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Sidebar Filters */}
      <aside className="col-span-12 lg:col-span-3 space-y-10">
        <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm sticky top-32">
          <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-4">
            <SlidersHorizontal size={22} className="text-emerald-600" /> Filters
          </h3>
          
          <div className="space-y-10">
            {/* Categories */}
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 mb-6">Categories</h4>
              <div className="space-y-4">
                {['All Categories', 'Fruits', 'Vegetables', 'Grains', 'Dairy Products', 'Organic'].map(cat => (
                  <label key={cat} className="flex items-center gap-4 group cursor-pointer">
                    <button 
                      className={`w-6 h-6 rounded-xl border-2 flex items-center justify-center transition-all ${selectedCategory === cat ? 'bg-emerald-600 border-emerald-600 shadow-lg shadow-emerald-500/30' : 'border-slate-100 bg-slate-50 group-hover:border-emerald-200'}`}
                      onClick={() => setSelectedCategory(cat)}
                    >
                      {selectedCategory === cat && <div className="w-2 h-2 bg-white rounded-full"></div>}
                    </button>
                    <span className={`text-[13px] font-black uppercase tracking-widest transition-all ${selectedCategory === cat ? 'text-emerald-800' : 'text-slate-400 group-hover:text-emerald-600'}`}>{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 mb-6">Price Range</h4>
              <input 
                type="range" 
                min="0" max="1000" 
                value={priceRange} 
                onChange={(e) => setPriceRange(parseInt(e.target.value))}
                className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
              <div className="flex justify-between mt-5 text-[11px] font-black text-slate-500 tracking-tighter">
                <span className="bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100 uppercase">₹0</span>
                <span className="bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-100 text-emerald-700 uppercase tracking-widest">Max: ₹{priceRange}</span>
              </div>
            </div>

            {/* Ratings */}
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 mb-6">Ratings</h4>
              {[5, 4, 3, 2].map(rating => (
                <label key={rating} className="flex items-center gap-4 py-2 group cursor-pointer">
                  <div className="w-6 h-6 bg-slate-50 border border-slate-100 rounded-lg flex items-center justify-center group-hover:bg-white group-hover:border-emerald-100 transition-all">
                     <input type="checkbox" className="w-3 h-3 appearance-none checked:bg-emerald-600 rounded-[2px] transition-all cursor-pointer" />
                  </div>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map(s => (
                      <Star key={s} size={14} className={s <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-100'} />
                    ))}
                    <span className="text-[11px] font-black text-slate-400 ml-2 uppercase tracking-widest">& Up</span>
                  </div>
                </label>
              ))}
            </div>
            
            <button className="w-full py-5 bg-[#15803D] text-white rounded-[1.5rem] font-black text-xs tracking-[0.2em] shadow-2xl shadow-emerald-900/20 hover:bg-[#166534] hover:-translate-y-1 transition-all active:scale-[0.98]">
              APPLY FILTERS
            </button>
          </div>
        </div>
      </aside>

      {/* Main Grid */}
      <main className="col-span-12 lg:col-span-9 space-y-10">
        <div className="bg-white rounded-[2.5rem] p-6 px-10 border border-slate-100 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-8">
            <p className="text-sm font-black text-slate-900 tracking-tight uppercase">Found <span className="text-emerald-600 text-xl mx-1 font-black">{filtered.length}</span> Products</p>
            <div className="h-8 w-px bg-slate-100"></div>
            <div className="flex bg-slate-50 p-1.5 rounded-2xl">
              <button className="p-2.5 bg-white rounded-xl shadow-md text-emerald-600 transition-all"><GridIcon size={20} /></button>
              <button className="p-2.5 text-slate-300 hover:text-emerald-600 transition-all"><List size={20} /></button>
            </div>
          </div>
          <div className="flex items-center gap-4">
             <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Sort:</span>
             <button className="flex items-center gap-4 bg-slate-50 px-6 py-3 rounded-2xl text-xs font-black text-slate-700 hover:bg-white border-2 border-transparent hover:border-emerald-100 transition-all uppercase tracking-widest">
                {sortOption} <ChevronDown size={14} className="text-emerald-600" />
             </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
          {filtered.map((p, i) => (
            <ProductCard 
              key={p._id || p.id}
              p={p} 
              index={i} 
              setSelectedProduct={setSelectedProduct}
              setActiveTab={setActiveTab}
            />
          ))}
        </div>
      </main>
    </div>
  );
};

export default Products;
