import React from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, Truck, ShieldCheck, UserCircle, Leaf, Sparkles, Zap
} from 'lucide-react';
import ProductCard from '../components/ProductCard';

const Home = ({ products, setActiveTab, setSelectedProduct, setSelectedCategory }) => {
  const featured = products.slice(0, 4);

  return (
      <div className="space-y-32">
      {/* Hero Section */}
      <section className="relative h-[640px] rounded-[4rem] overflow-hidden group shadow-2xl">
        <img 
          src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=1200"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
          alt="hero" 
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        <div className="absolute inset-0 flex flex-col justify-end p-20 text-white pb-24">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl"
          >
            <div className="flex items-center gap-3 mb-8 bg-white/10 backdrop-blur w-fit px-5 py-2 rounded-full border border-white/20">
               <Sparkles size={16} className="text-emerald-400" />
               <span className="text-[10px] font-black uppercase tracking-[0.3em]">Freshly Harvested Daily</span>
            </div>
            <h2 className="text-7xl font-black leading-[0.95] mb-8 tracking-tighter shadow-sm">
              Farm Fresh To <br />
              <span className="text-emerald-400">Your Table</span>
            </h2>
            <p className="text-xl text-slate-200 font-medium max-w-2xl mb-12 leading-relaxed opacity-80 uppercase tracking-widest text-[14px]">
              Direct connection between local farmers and your family. <br />Experience the real taste of organic harvest.
            </p>
            <div className="flex gap-6">
              <button 
                onClick={() => setActiveTab('listing')}
                className="bg-emerald-600 hover:bg-emerald-700 text-white py-5 px-14 rounded-3xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-emerald-900/40 transition-all hover:-translate-y-1 active:scale-95"
              >
                Shop Collection
              </button>
              <button 
                onClick={() => setActiveTab('farmer')}
                className="bg-white/10 backdrop-blur hover:bg-white/20 text-white py-5 px-14 rounded-3xl font-black text-xs uppercase tracking-[0.2em] border border-white/20 transition-all active:scale-95"
              >
                Our Farmers
              </button>
            </div>
          </motion.div>
        </div>
      </section>


      {/* Bento Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { label: 'Hyper Local', sub: 'From your neighborhood', icon: Leaf, color: 'text-emerald-600 bg-emerald-50' },
          { label: 'Free Logistics', sub: 'On orders over ₹499', icon: Truck, color: 'text-blue-600 bg-blue-50' },
          { label: 'Bank Grade', sub: 'Encrypted payments', icon: ShieldCheck, color: 'text-purple-600 bg-purple-50' },
          { label: 'Direct Support', sub: 'Supporting 120+ Families', icon: Zap, color: 'text-amber-600 bg-amber-50' },
        ].map((item, i) => (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            key={item.label} 
            className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm flex flex-col items-center text-center gap-6 group hover:shadow-xl transition-all"
          >
            <div className={`${item.color} w-16 h-16 rounded-3xl flex items-center justify-center transition-transform group-hover:scale-110 group-hover:rotate-6`}>
              <item.icon size={28} />
            </div>
            <div>
              <h4 className="text-lg font-black text-slate-800 tracking-tight uppercase leading-none mb-2">{item.label}</h4>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">{item.sub}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Featured Collection */}
      <section>
        <div className="flex justify-between items-end mb-16 px-5">
          <div className="space-y-4">
            <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase">Market Spotlight</h2>
            <div className="h-1.5 w-24 bg-emerald-600 rounded-full"></div>
          </div>
          <button 
            onClick={() => setActiveTab('listing')}
            className="group flex items-center gap-4 text-emerald-700 font-black text-xs uppercase tracking-[0.2em] border-2 border-emerald-100 px-8 py-3.5 rounded-2xl hover:bg-emerald-600 hover:text-white transition-all shadow-xl shadow-emerald-900/5 hover:shadow-emerald-900/20"
          >
            Explore Full Market <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {featured.map((p, i) => (
            <ProductCard 
              key={p._id || p.id}
              p={p}
              index={i}
              setSelectedProduct={setSelectedProduct}
              setActiveTab={setActiveTab}
            />
          ))}
        </div>
      </section>

      {/* Banner / Community */}
      <section className="bg-slate-950 rounded-[4rem] p-24 text-center text-white relative overflow-hidden group">
         <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-900/20 via-transparent to-transparent opacity-50 group-hover:scale-150 transition-transform duration-1000"></div>
         <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           className="relative z-10"
         >
           <h2 className="text-5xl font-black mb-8 tracking-tighter uppercase leading-[0.9]">Supporting 500+ <br /><span className="text-emerald-500">Local Farmers</span></h2>
           <p className="text-slate-400 font-bold text-lg mb-12 max-w-2xl mx-auto uppercase tracking-widest leading-relaxed">
             Join the revolution of direct-to-consumer farming. <br />Every purchase directly impacts a farmer's livelihood.
           </p>
           <button className="bg-white text-slate-950 py-5 px-16 rounded-[2rem] font-black text-xs uppercase tracking-[0.3em] hover:bg-emerald-500 hover:text-white transition-all hover:scale-105 active:scale-95 shadow-2xl">
              Meet Our Hero Farmers
           </button>
         </motion.div>
      </section>
    </div>
  );
};

export default Home;
