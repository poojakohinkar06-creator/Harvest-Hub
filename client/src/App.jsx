/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import { RefreshCw } from "lucide-react";
import Cart from "./pages/Cart";

// Components
import Navbar from "./components/Navbar";

// Pages
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import FarmerDashboard from "./pages/FarmerDashboard";
import Orders from "./pages/Orders";
import Chat from "./pages/Chat";
import Login from "./pages/Login";
import Register from "./pages/Register";

export default function App() {

  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [farmers, setFarmers] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [messages, setMessages] = useState([]);
  const [stats, setStats] = useState({ totalProducts: 0, totalOrders: 0, totalEarnings: 0 });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('home'); 
  const [cartOpen, setCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const [error, setError] = useState(null);

  const fetchData = async () => {
    setError(null);
    try {
      // Health check first
      try {
        console.log('Sending health check...');
        const healthRes = await fetch('/api/health');
        if (!healthRes.ok) throw new Error(`Health check failed: ${healthRes.status}`);
        const healthText = await healthRes.text();
        try {
          const healthData = JSON.parse(healthText);
          console.log('API Health Check:', healthData);
        } catch (hParseErr) {
          console.error('Failed to parse health check JSON. Received:', healthText.substring(0, 100));
          throw hParseErr;
        }
      } catch (hErr) {
        console.warn('API Health Check Failed:', hErr);
      }

      const endpoints = [
        { key: 'orders', url: '/api/orders' },
        { key: 'products', url: '/api/products' },
        { key: 'stats', url: '/api/stats' },
        { key: 'notifications', url: '/api/notifications' },
        { key: 'messages', url: '/api/messages' },
        { key: 'farmers', url: '/api/farmers' }
      ];

      const results = {};
      let hasError = false;
      
      for (const endpoint of endpoints) {
        try {
          const res = await fetch(endpoint.url);
          if (!res.ok) {
            console.error(`Fetch error for ${endpoint.key}: ${res.status}`);
            throw new Error(`Failed to fetch ${endpoint.key}`);
          }
          const text = await res.text();
          try {
            results[endpoint.key] = JSON.parse(text);
          } catch (parseErr) {
            console.error(`Failed to parse JSON for ${endpoint.key}. Received: ${text.substring(0, 100)}...`);
            throw parseErr;
          }
        } catch (err) {
          console.error(`Error fetching ${endpoint.key}:`, err);
          hasError = true;
          // Set result to empty to avoid crashing if one endpoint fails
          results[endpoint.key] = endpoint.key === 'stats' ? { totalProducts: 0, totalOrders: 0, totalEarnings: 0 } : [];
        }
      }

      if (results.orders) setOrders(results.orders);
      if (results.products) setProducts(results.products);
      if (results.stats) setStats(results.stats);
      if (results.notifications) setNotifications(results.notifications);
      if (results.messages) setMessages(results.messages);
      if (results.farmers) setFarmers(results.farmers);

      // Only set error if critical data is missing (e.g. products)
      if (hasError && (!results.products || results.products.length === 0)) {
        setError("Some data failed to load. The server might still be connecting to the database.");
      }

    } catch (error) {
      console.error('General Fetch Error:', error);
      setError("Failed to connect to the server. Please check your backend connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Longer delay to allow server and DB to settle
    const timeout = setTimeout(fetchData, 3000);
    const interval = setInterval(fetchData, 60000); 
    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, []);

  const placeOrder = async (product) => {
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: 'user_current',
          productId: product._id || product.id,
          productName: product.name,
          quantity: 1,
          totalPrice: product.price,
        }),
      });
      if (response.ok) {
        fetchData();
        setActiveTab('orders');
      }
    } catch (error) {
      console.error('Error placing order:', error);
    }
  };

  const markAllAsRead = async () => {
    try {
      await fetch('/api/notifications/read-all', { method: 'POST' });
      fetchData();
    } catch (error) {
      console.error('Error marking all as read:', error);
    }
  };

  const sendMessage = async (text) => {
    try {
      await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sender: 'Customer', text }),
      });
      fetchData();
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const renderContent = () => {
    if (loading) return (
      <div className="flex flex-col items-center justify-center py-40 text-slate-400">
        <RefreshCw size={48} className="animate-spin mb-6 text-emerald-600" />
        <p className="text-xl font-bold font-display uppercase tracking-widest">Connecting to Farmer Market...</p>
      </div>
    );

    if (error) return (
      <div className="flex flex-col items-center justify-center py-40 text-center">
        <div className="bg-red-50 p-8 rounded-[2rem] border border-red-100 max-w-lg">
          <h2 className="text-2xl font-black text-red-600 mb-4 tracking-tight uppercase">Connection Error</h2>
          <p className="text-slate-600 font-bold mb-8 uppercase tracking-widest text-sm leading-relaxed">{error}</p>
          <button 
            onClick={fetchData}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl transition-all active:scale-95 flex items-center gap-4 mx-auto"
          >
            <RefreshCw size={16} /> Retry Connection
          </button>
        </div>
      </div>
    );

    switch (activeTab) {

  case 'home':
    return (
      <Home
        products={products}
        setActiveTab={setActiveTab}
        setSelectedCategory={setSelectedCategory}
        setSelectedProduct={setSelectedProduct}
      />
    );

  case 'listing':
    return (
      <Products
        products={products}
        setSelectedProduct={setSelectedProduct}
        setActiveTab={setActiveTab}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        searchQuery={searchQuery}
      />
    );

  case 'details':
    return (
      <ProductDetails
        product={selectedProduct}
        farmers={farmers}
        setActiveTab={setActiveTab}
      />
    );
  {activeTab === 'cart' && (
  <Cart />
)}  


  case 'farmer':
    return <FarmerDashboard stats={stats} orders={orders} />;

  case 'orders':
    return <Orders orders={orders} />;

  case 'chat':
    return (
      <Chat
        messages={messages}
        sendMessage={sendMessage}
        farmerData={farmers[0]}
      />
    );

  case 'cart':
    return <Cart />;

  default:
    return (
      <Home
        products={products}
        setActiveTab={setActiveTab}
        setSelectedCategory={setSelectedCategory}
        setSelectedProduct={setSelectedProduct}
      />
    );
}
  };

  return (
    <BrowserRouter>
    <CartProvider>
       <Routes>

        {/* Login Page */}
        <Route
          path="/login"
          element={!user ? <Login /> : <Navigate to="/" />}
        />

        {/* Register Page */}
        <Route
          path="/register"
          element={!user ? <Register /> : <Navigate to="/" />}
        />

        {/* Customer Home */}
        <Route
          path="/"
          element={
            user ? (
              user.role === "customer" ? (

                <div className="min-h-screen bg-[#F8FAFC]">

                  <Navbar 
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                    unreadCount={unreadCount}
                    showNotifications={showNotifications}
                    setShowNotifications={setShowNotifications}
                    showProfileMenu={showProfileMenu}
                    setShowProfileMenu={setShowProfileMenu}
                    notifications={notifications}
                    markAllAsRead={markAllAsRead}
                  />

                  <main className="max-w-[1440px] mx-auto px-10 py-12">
                    {renderContent()}
                  </main>

                </div>

              ) : (
                <Navigate to="/farmer-dashboard" />
              )
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* Farmer Dashboard */}
        <Route
  path="/farmer-dashboard"
  element={
    user ? (
      user.role === "farmer" ? (

        <div className="min-h-screen bg-[#F8FAFC]">

          <Navbar 
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            unreadCount={unreadCount}
            showNotifications={showNotifications}
            setShowNotifications={setShowNotifications}
            showProfileMenu={showProfileMenu}
            setShowProfileMenu={setShowProfileMenu}
            notifications={notifications}
            markAllAsRead={markAllAsRead}
          />

          <main className="max-w-[1440px] mx-auto px-10 py-12">
            <FarmerDashboard stats={stats} orders={orders} />
          </main>

        </div>

      ) : (
        <Navigate to="/" />
      )
    ) : (
      <Navigate to="/login" />
    )
  }
/>

      </Routes>
    </CartProvider>
    </BrowserRouter>
  );
}
 