import React, { useEffect, useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';
import { ShoppingBag, Clock, CheckCircle } from 'lucide-react';
import { apiFetch } from '../lib/api';

const BuyerOverview = () => {
  const { user, token } = useAuth();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    apiFetch('/api/stats/buyer', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(data => setStats(data))
      .catch(err => console.error('Stats fetch error:', err.message));
  }, [token]);

  if (!stats) return <div style={{ padding: '40px', textAlign: 'center' }}>Loading your dashboard...</div>;

  return (
    <div className="fade-in">
      <h1 style={{ marginBottom: '30px' }}>Welcome back, {user?.name}!</h1>
      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Total Orders</span>
          <span className="stat-value">{stats.totalOrders}</span>
        </div>
        <div className="stat-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="stat-label">Active Orders</span>
            <Clock size={18} color="var(--primary)" />
          </div>
          <span className="stat-value">{stats.activeOrders}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Total Spent</span>
          <span className="stat-value">₹{stats.totalSpent.toLocaleString()}</span>
        </div>
      </div>
      
      <div className="card">
        <h3>Order Status Updates</h3>
        <p style={{ color: 'var(--text-muted)', marginTop: '10px', fontSize: '0.9rem' }}>
          Real-time updates will appear here and in your notification center as farmers update your order status.
        </p>
      </div>
    </div>
  );
};

const BuyerOrders = () => {
  const [orders, setOrders] = useState([]);
  const { token } = useAuth();

  useEffect(() => {
    apiFetch('/api/orders/history', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(data => setOrders(data))
      .catch(err => console.error('Orders fetch error:', err.message));
  }, [token]);

  return (
    <div className="fade-in">
      <h1 style={{ marginBottom: '30px' }}>My Orders</h1>
      <div className="card" style={{ padding: '0' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '15px' }}>Order ID</th>
              <th style={{ padding: '15px' }}>Date</th>
              <th style={{ padding: '15px' }}>Total Amount</th>
              <th style={{ padding: '15px' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o._id || o.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '15px' }}>#{o._id || o.id}</td>
                <td style={{ padding: '15px' }}>{new Date(o.createdAt).toLocaleDateString()}</td>
                <td style={{ padding: '15px' }}>₹{o.total}</td>
                <td style={{ padding: '15px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {o.status === 'pending' ? <Clock size={16} color="var(--secondary)" /> : <CheckCircle size={16} color="var(--primary)" />}
                    <span style={{ 
                      padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '600',
                      background: o.status === 'pending' ? 'rgba(255, 160, 0, 0.1)' : 'rgba(46, 125, 50, 0.1)',
                      color: o.status === 'pending' ? 'var(--secondary)' : 'var(--primary)'
                    }}>
                      {o.status}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td colSpan={4} style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
                  You haven't placed any orders yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const BuyerDashboard = () => {
  return (
    <div className="dashboard-layout">
      <Sidebar role="buyer" />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<BuyerOverview />} />
          <Route path="/orders" element={<BuyerOrders />} />
        </Routes>
      </main>
    </div>
  );
};

export default BuyerDashboard;
