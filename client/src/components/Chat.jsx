import React, { useState, useEffect, useRef } from 'react';
import { Send, X, Menu, Search, Check } from 'lucide-react';

const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const scrollRef = useRef(null);

  const fetchMessages = async () => {
    try {
      const res = await fetch('/api/messages');
      const data = await res.json();
      setMessages(data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    try {
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sender: 'Customer', text: inputText }),
      });
      if (response.ok) {
        setInputText('');
        fetchMessages();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const formatTime = (dateStr) => {
    return new Date(dateStr).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="glass-card flex-1 flex flex-col overflow-hidden max-h-[500px]">
      <div className="px-5 py-4 border-b border-slate-100 flex justify-between items-center bg-emerald-900 text-white">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(72,222,128,0.5)]"></div>
          <h3 className="font-bold text-sm uppercase tracking-wider">Chat with Farmer</h3>
        </div>
        <button className="opacity-60 hover:opacity-100"><Menu size={16} /></button>
      </div>
      
      <div ref={scrollRef} className="p-4 flex-1 bg-slate-50/50 space-y-4 overflow-y-auto min-h-[250px]">
        {messages.map((msg) => (
          <div key={msg._id || msg.id} className={`flex ${msg.sender === 'Customer' ? 'flex-col items-end' : 'gap-2'}`}>
            {msg.sender !== 'Customer' && (
              <img src="https://ui-avatars.com/api/?name=Farmer+Joe&background=15803D&color=fff" className="w-8 h-8 rounded-full border border-white shadow-sm" alt="f" />
            )}
            <div className={`p-3 rounded-2xl border max-w-[85%] shadow-sm ${
              msg.sender === 'Customer' 
                ? 'bg-emerald-700 text-white border-transparent rounded-tr-none' 
                : 'bg-white border-slate-100 rounded-tl-none'
            }`}>
              <div className="flex items-center gap-2 mb-1">
                <span className={`font-bold text-[10px] ${msg.sender === 'Customer' ? 'text-emerald-100' : 'text-slate-800'}`}>
                  {msg.sender}
                </span>
                {msg.sender !== 'Customer' && <span className="text-[8px] text-emerald-500 font-bold uppercase">Online</span>}
              </div>
              <p className={`text-[11px] leading-relaxed ${msg.sender === 'Customer' ? 'text-white' : 'text-slate-700'}`}>
                {msg.text}
              </p>
              <p className={`text-[8px] mt-1.5 text-right font-medium ${msg.sender === 'Customer' ? 'text-emerald-200' : 'text-slate-400'}`}>
                {formatTime(msg.createdAt)}
                {msg.sender === 'Customer' && <Check size={8} className="inline ml-1" />}
              </p>
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={sendMessage} className="p-3 bg-white border-t border-slate-100">
        <div className="bg-slate-100 p-2 rounded-xl flex items-center gap-2 border border-slate-200">
          <input 
            type="text" 
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 bg-transparent px-2 text-xs focus:outline-none focus:ring-0"
          />
          <button type="submit" className="bg-emerald-700 text-white p-2 rounded-lg hover:bg-emerald-800 shadow-md">
            <Send size={14} />
          </button>
        </div>
      </form>
    </div>
  );
};

export default Chat;
