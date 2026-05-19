import React, { useState, useEffect, useRef } from 'react';
import { Search, MoreVertical, Phone, Video, Send, Check, Paperclip, Smile, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';

const ChatPage = ({ messages, sendMessage, farmerData }) => {
  const [inputText, setInputText] = useState('');
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    sendMessage(inputText);
    setInputText('');
  };

  const chats = [
    { id: 'f1', name: 'Ramesh Farm', lastMsg: 'Hello! How can I help you?', time: '10:30 AM', online: true, unread: 1 },
    { id: 'f2', name: 'Suresh Farm', lastMsg: 'Your oranges are packed.', time: 'Yesterday', online: false, unread: 0 },
    { id: 'f3', name: 'Mahesh Farm', lastMsg: 'Thank you for the order!', time: 'Yesterday', online: false, unread: 0 },
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 h-[700px] bg-white rounded-[3.5rem] shadow-2xl border border-slate-100 overflow-hidden grid grid-cols-12">
      {/* Sidebar */}
      <div className="col-span-12 lg:col-span-4 border-r border-slate-100 flex flex-col h-full bg-slate-50/30">
        <div className="p-10 border-b border-slate-100 bg-white">
          <h2 className="text-3xl font-black text-slate-900 mb-8">Chats</h2>
          <div className="relative group">
            <Search size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-600 transition-colors" />
            <input 
              type="text" 
              placeholder="Search chats..." 
              className="w-full bg-slate-50 border-2 border-transparent focus:border-emerald-100 focus:bg-white rounded-2xl py-4 pl-14 pr-6 text-sm font-bold text-slate-700 transition-all outline-none"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {chats.map((chat) => (
            <div key={chat.id} className={`p-6 rounded-[2rem] flex gap-5 items-center cursor-pointer transition-all ${chat.id === 'f1' ? 'bg-[#15803D] text-white shadow-2xl shadow-emerald-900/20' : 'hover:bg-white'}`}>
              <div className="relative shrink-0">
                 <img src={`https://ui-avatars.com/api/?name=${chat.name}&background=${chat.id === 'f1' ? 'fff' : '15803D'}&color=${chat.id === 'f1' ? '15803D' : 'fff'}`} className="w-16 h-16 rounded-[1.25rem] shadow-lg" alt="av" />
                 {chat.online && <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-400 border-[3px] border-white rounded-full"></div>}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-black text-lg truncate tracking-tight">{chat.name}</h4>
                  <span className={`text-[10px] font-bold ${chat.id === 'f1' ? 'text-emerald-200' : 'text-slate-400'}`}>{chat.time}</span>
                </div>
                <div className="flex justify-between items-center">
                  <p className={`text-sm truncate font-medium ${chat.id === 'f1' ? 'text-white/80' : 'text-slate-400'}`}>{chat.lastMsg}</p>
                  {chat.unread > 0 && chat.id !== 'f1' && (
                    <span className="w-5 h-5 bg-emerald-600 text-white rounded-full flex items-center justify-center text-[10px] font-black">{chat.unread}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="hidden lg:flex col-span-8 flex-col h-full bg-white relative">
        <div className="p-10 border-b border-slate-100 flex justify-between items-center">
           <div className="flex items-center gap-6">
              <div className="relative">
                 <img src="https://ui-avatars.com/api/?name=Ramesh+Farm&background=15803D&color=fff" className="w-14 h-14 rounded-2xl shadow-md border-2 border-slate-50" alt="av" />
                 <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-400 border-[3px] border-white rounded-full scale-110"></div>
              </div>
              <div>
                <h3 className="text-2xl font-black text-slate-800 tracking-tight leading-none">Ramesh Farm</h3>
                <p className="text-xs font-bold text-emerald-600 uppercase tracking-widest mt-2 flex items-center gap-2">
                  <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span> Online
                </p>
              </div>
           </div>
           <div className="flex gap-4">
              <button className="bg-slate-50 p-4 rounded-2xl text-slate-400 hover:text-emerald-600 transition-all"><Phone size={20} /></button>
              <button className="bg-slate-50 p-4 rounded-2xl text-slate-400 hover:text-emerald-600 transition-all"><Video size={20} /></button>
              <button className="bg-slate-50 p-4 rounded-2xl text-slate-400 hover:text-emerald-600 transition-all"><MoreVertical size={20} /></button>
           </div>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto p-12 space-y-10 bg-slate-50/30">
          <div className="flex justify-center mb-6">
             <span className="bg-white px-6 py-2 rounded-full text-[10px] font-black text-slate-400 uppercase tracking-widest shadow-sm">Today</span>
          </div>
          
          {messages.map((msg, i) => (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              key={msg._id || i} 
              className={`flex ${msg.sender === 'Customer' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[70%] p-6 rounded-[2.5rem] shadow-xl relative group ${
                msg.sender === 'Customer' 
                  ? 'bg-[#15803D] text-white rounded-tr-none' 
                  : 'bg-white text-slate-700 rounded-tl-none border border-slate-100'
              }`}>
                <p className="text-base font-medium leading-relaxed">{msg.text}</p>
                <div className={`mt-3 flex items-center justify-end gap-2 text-[10px] font-bold ${msg.sender === 'Customer' ? 'text-emerald-200' : 'text-slate-400'}`}>
                  {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  {msg.sender === 'Customer' && <Check size={12} className="inline" />}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="p-10 border-t border-slate-100 bg-white">
           <form onSubmit={handleSend} className="flex items-center gap-6 bg-slate-50 p-3 rounded-[2rem] border-2 border-transparent focus-within:border-emerald-100 transition-all group shadow-inner">
             <button type="button" className="p-4 rounded-2xl text-slate-400 hover:text-emerald-600 hover:bg-white transition-all"><Paperclip size={24} /></button>
             <input 
               type="text" 
               value={inputText}
               onChange={(e) => setInputText(e.target.value)}
               placeholder="Type your message here..." 
               className="flex-1 bg-transparent px-4 py-2 font-bold text-slate-700 outline-none placeholder:text-slate-400"
             />
             <button type="button" className="p-4 rounded-2xl text-slate-400 hover:text-emerald-600 hover:bg-white transition-all"><Smile size={24} /></button>
             <button 
               type="submit"
               className="bg-[#15803D] text-white p-5 rounded-2xl shadow-2xl shadow-emerald-900/40 hover:bg-[#166534] transition-all hover:scale-105 active:scale-95"
             >
               <Send size={24} />
             </button>
           </form>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;
