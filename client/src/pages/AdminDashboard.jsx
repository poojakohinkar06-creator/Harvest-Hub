import React, { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, Package, ShoppingBag, IndianRupee, Check, X } from 'lucide-react';
import { apiFetch } from '../lib/api';

const AdminOverview = () => {
  const [stats, setStats] = useState(null);
  const { token } = useAuth();

  useEffect(() => {
    apiFetch('/api/stats/admin', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(data => setStats(data))
      .catch(err => console.error('Stats fetch error:', err.message));
  }, [token]);

  if (!stats) return <div>Loading stats...</div>;

  return (
    <div className="fade-in">
      <h1 style={{ marginBottom: '30px' }}>Admin Dashboard</h1>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span className="stat-label">Total Revenue</span>
            <IndianRupee size={20} color="var(--primary)" />
          </div>
          <span className="stat-value">₹{stats.revenue}</span>
        </div>
        <div className="stat-card">
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span className="stat-label">Total Users</span>
            <Users size={20} color="var(--primary)" />
          </div>
          <span className="stat-value">{stats.usersCount}</span>
        </div>
        <div className="stat-card">
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span className="stat-label">Total Orders</span>
            <ShoppingBag size={20} color="var(--primary)" />
          </div>
          <span className="stat-value">{stats.ordersCount}</span>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '40px' }}>
        <h3 style={{ marginBottom: '20px' }}>Revenue Growth</h3>
        <div style={{ height: '300px', width: '100%' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stats.revenueData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="date" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip />
              <Bar dataKey="amount" fill="var(--primary)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

const AdminApprovals = () => {
  const [pending, setPending] = useState([]);
  const { token } = useAuth();

  const fetchPending = () => {
    apiFetch('/api/admin/pending-products', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(data => setPending(data))
      .catch(err => console.error('Pending products fetch error:', err.message));
  };

  useEffect(() => {
    fetchPending();
  }, [token]);

  const handleApprove = async (id) => {
    try {
      await apiFetch(`/api/admin/approve-product/${id}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchPending();
    } catch (err) {
      alert(err.message || 'Approval failed');
    }
  };

  return (
    <div className="fade-in">
      <h1 style={{ marginBottom: '30px' }}>Product Approvals</h1>
      <div className="card" style={{ padding: '0' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '15px' }}>Product</th>
              <th style={{ padding: '15px' }}>Farmer</th>
              <th style={{ padding: '15px' }}>Price</th>
              <th style={{ padding: '15px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {pending.map((p) => (
              <tr key={p._id || p.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '15px' }}>{p.name}</td>
                <td style={{ padding: '15px' }}>{p.farmerName}</td>
                <td style={{ padding: '15px' }}>₹{p.price}</td>
                <td style={{ padding: '15px' }}>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button 
                      onClick={() => handleApprove(p._id || p.id)}
                      style={{ background: 'var(--primary)', color: 'white', padding: '6px 12px', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}
                    >
                      <Check size={16} /> Approve
                    </button>
                    <button style={{ background: '#dc3545', color: 'white', padding: '6px 12px', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <X size={16} /> Reject
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {pending.length === 0 && (
              <tr>
                <td colSpan={4} style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
                  No pending products for approval.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const { token } = useAuth();

  useEffect(() => {
    apiFetch('/api/admin/users', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(data => setUsers(data))
      .catch(err => console.error('Users fetch error:', err.message));
  }, [token]);

  return (
    <div className="fade-in">
      <h1 style={{ marginBottom: '30px' }}>User Management</h1>
      <div className="card" style={{ padding: '0' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '15px' }}>Name</th>
              <th style={{ padding: '15px' }}>Email</th>
              <th style={{ padding: '15px' }}>Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id || u.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '15px' }}>{u.name}</td>
                <td style={{ padding: '15px' }}>{u.email}</td>
                <td style={{ padding: '15px' }}>
                  <span style={{ 
                    padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '600',
                    background: 'rgba(0,0,0,0.05)', textTransform: 'capitalize'
                  }}>
                    {u.role}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  return (
    <div className="dashboard-layout">
      <Sidebar role="admin" />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<AdminOverview />} />
          <Route path="/approvals" element={<AdminApprovals />} />
          <Route path="/users" element={<AdminUsers />} />
          <Route path="/all-orders" element={<div>All Orders View (Admin)</div>} />
        </Routes>
      </main>
    </div>
  );
};

export default AdminDashboard;
