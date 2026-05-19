import React from 'react';
import { 
  Home, ShoppingBag, ClipboardList, UserCircle, MessageSquare, 
  Search, Bell, ShoppingCart, ChevronDown, User, LayoutDashboard, Settings, HelpCircle, LogOut, Package, Star
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ 
  activeTab, 
  setActiveTab, 
  searchQuery, 
  setSearchQuery, 
  unreadCount, 
  showNotifications, 
  setShowNotifications, 
  showProfileMenu, 
  setShowProfileMenu, 
  notifications, 
  markAllAsRead 
}) {
  const { totalItems } = useCart();
const { user, logout } = useAuth();

  const navLinks = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'listing', label: 'Shop', icon: ShoppingBag },
    { id: 'orders', label: 'My Orders', icon: ClipboardList },
    { id: 'farmer', label: 'Farmers', icon: UserCircle },
    { id: 'chat', label: 'Messages', icon: MessageSquare }
  ];

  return (
    <header className="bg-white/80 backdrop-blur-xl border-b border-slate-100 sticky top-0 z-[100] py-4 transition-all">
      <div className="max-w-[1440px] mx-auto px-10 flex items-center justify-between gap-12">
        {/* Logo */}
        <div 
          className="flex items-center gap-3 shrink-0 cursor-pointer group"
          onClick={() => setActiveTab('home')}
        >
          <div className="w-12 h-12 bg-[#15803D] rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-emerald-900/10 group-hover:scale-105 transition-transform">F</div>
          <div className="hidden sm:block">
            <h1 className="text-2xl font-black tracking-tight text-slate-900 leading-none">Farmer Market</h1>
            <p className="text-[10px] text-emerald-600 font-black uppercase tracking-[0.2em] mt-1.5 ml-0.5">Agriculture Hub</p>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="hidden xl:flex items-center gap-10">
          {navLinks.map(link => (
            <button 
              key={link.id}
              onClick={() => setActiveTab(link.id)}
              className={`flex items-center gap-2.5 text-[13px] font-black uppercase tracking-widest transition-all relative py-2 ${activeTab === link.id ? 'text-[#15803D]' : 'text-slate-400 hover:text-emerald-300'}`}
            >
              <link.icon size={16} />
              {link.label}
              {activeTab === link.id && (
                <motion.div layoutId="nav-line" className="absolute -bottom-1 left-0 right-0 h-1 bg-[#15803D] rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* Search Bar */}
        <div className="flex-1 max-w-xl hidden md:flex items-center gap-4 bg-slate-50 border-2 border-transparent focus-within:border-emerald-100 focus-within:bg-white rounded-2xl px-6 py-2 transition-all group">
          <Search size={18} className="text-slate-400 group-focus-within:text-emerald-600 transition-colors" />
          <input 
            type="text" 
            placeholder="Search farm products..." 
            className="w-full bg-transparent text-sm font-bold text-slate-700 outline-none placeholder:text-slate-400"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="bg-emerald-600 text-white p-2 rounded-xl hover:bg-emerald-700 shadow-lg shadow-emerald-900/10 transition-colors">
            <Search size={14} />
          </button>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-5">
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-3 bg-slate-50 rounded-2xl text-slate-400 hover:text-emerald-600 hover:bg-white transition-all relative"
              >
                <Bell size={22} />
                {unreadCount > 0 && (
                  <span className="absolute top-2 right-2 w-4 h-4 bg-red-500 border-2 border-white rounded-full text-[8px] flex items-center justify-center font-black text-white">{unreadCount}</span>
                )}
              </button>
              
              <AnimatePresence>
                {showNotifications && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.95 }}
                    className="absolute right-0 mt-4 w-96 bg-white rounded-[2rem] shadow-2xl border border-slate-100 overflow-hidden z-[200]"
                  >
                    <div className="p-8 border-b border-slate-50 bg-slate-50/50 flex justify-between items-center">
                      <h3 className="text-lg font-black text-slate-800 tracking-tight">Notifications</h3>
                      <button onClick={markAllAsRead} className="text-[10px] font-black uppercase text-emerald-600 hover:underline">Mark all read</button>
                    </div>
                    <div className="max-h-[400px] overflow-y-auto">
                      {notifications.length > 0 ? (
                        [...notifications].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map(note => (
                          <div key={note._id || note.id} className={`p-6 border-b border-slate-50 flex gap-5 transition-colors ${note.read ? 'opacity-50' : 'bg-emerald-50/10 hover:bg-emerald-50/20'}`}>
                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${note.read ? 'bg-slate-100 text-slate-400' : 'bg-emerald-100 text-emerald-600'}`}>
                              {note.message.includes('Order') ? <Package size={20} /> : <Star size={20} />}
                            </div>
                            <div>
                              <p className="text-sm font-black text-slate-700 leading-tight mb-1.5">{note.message}</p>
                              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{new Date(note.createdAt).toLocaleTimeString()}</p>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="p-12 text-center text-slate-400 font-bold text-sm italic">No notifications</div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
  onClick={() => setActiveTab("cart")}
  className="p-3 bg-slate-50 rounded-2xl text-slate-400 hover:text-emerald-600 hover:bg-white transition-all relative"
>              <ShoppingCart size={22} />
              {totalItems > 0 && (
                <span className="absolute top-2 right-2 w-4 h-4 bg-emerald-600 border-2 border-white rounded-full text-[8px] flex items-center justify-center font-black text-white">{totalItems}</span>
              )}
            </button>
          </div>

          <div className="h-10 w-px bg-slate-100 hidden sm:block"></div>

          {/* Profile */}
          <div className="relative">
            <button 
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-4 bg-slate-50/80 p-2 pr-5 rounded-[1.5rem] hover:bg-slate-100/50 transition-all border border-transparent hover:border-emerald-100 group"
            >
              <div className="w-10 h-10 rounded-2xl overflow-hidden border-2 border-white shadow-md">
                <img
  src={`https://ui-avatars.com/api/?name=${user?.name || "User"}&background=15803D&color=fff`}
  className="w-full h-full object-cover"
  alt="p"
/>
          
              </div>
              <div className="hidden lg:block text-left">
                <p className="text-xs font-black text-slate-900 leading-none">
  {user?.name || "User"}
</p>
                <p className="text-[9px] text-[#15803D] font-black uppercase tracking-widest mt-1.5">
  {user?.role || "User"}
</p>
              </div>
              <ChevronDown size={14} className={`text-slate-400 transition-transform ${showProfileMenu ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {showProfileMenu && (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-4 w-64 bg-white rounded-[2rem] shadow-2xl border border-slate-100 p-3 z-[200]"
                >
                  {[
                    { icon: User, label: 'Profile' },
                    { icon: LayoutDashboard, label: 'Dashboard', onClick: () => setActiveTab('farmer') },
                    { icon: Settings, label: 'Settings' },
                    { icon: HelpCircle, label: 'Help' },
                    { 
  icon: LogOut, 
  label: 'Logout', 
  color: 'text-red-500',
  onClick: logout
}
                  ].map(item => (
                    <button 
                      key={item.label}
                      onClick={() => {
  if (item.onClick) {
    item.onClick();
  }

  setShowProfileMenu(false);
}}
                      className={`w-full flex items-center gap-4 p-4 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-slate-50 transition-colors ${item.color || 'text-slate-600'}`}
                    >
                      <item.icon size={18} />
                      {item.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
}
