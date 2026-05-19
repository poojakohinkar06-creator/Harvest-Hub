import React, { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from '../context/AuthContext';
import { apiFetch } from '../lib/api';
import { Bell, Check, X, Package, MessageSquare, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const NotificationCenter = () => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [toast, setToast] = useState(null); // Added toast state
  const dropdownRef = useRef(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    if (!user) return;

    // Fetch initial notifications
    apiFetch('/api/notifications')
      .then(data => setNotifications(data))
      .catch(err => console.error('Error fetching notifications:', err));

    // Socket listener
    const socket = io(window.location.origin);
    
    socket.emit('join', user.id);

    socket.on('new_notification', (notification) => {
      setNotifications(prev => [notification, ...prev]);
      setToast(notification); // Show toast
      setTimeout(() => setToast(null), 5000); // Hide after 5 seconds
    });

    return () => socket.close();
  }, [user]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const markAllAsRead = async () => {
    try {
      await apiFetch('/api/notifications/read', { method: 'PUT' });
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    } catch (err) {
      console.error('Error marking notifications as read:', err);
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case 'order_placed': return <Package size={16} color="var(--primary)" />;
      case 'status_changed': return <Check size={16} color="var(--primary-light)" />;
      case 'chat': return <MessageSquare size={16} color="#3b82f6" />;
      default: return <AlertCircle size={16} color="var(--text-muted)" />;
    }
  };

  if (!user) return null;

  return (
    <div style={{ position: 'relative' }} ref={dropdownRef}>
      <button 
        onClick={() => setShowDropdown(!showDropdown)}
        className="nav-link"
        style={{ position: 'relative', display: 'flex', alignItems: 'center', background: 'none' }}
        aria-label="Notifications"
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span style={{
            position: 'absolute',
            top: '-5px',
            right: '-5px',
            background: '#ef4444',
            color: 'white',
            fontSize: '10px',
            fontWeight: 'bold',
            borderRadius: '50%',
            height: '16px',
            width: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {showDropdown && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            style={{
              position: 'absolute',
              right: 0,
              marginTop: '12px',
              width: '320px',
              background: 'white',
              borderRadius: '12px',
              boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)',
              border: '1px solid var(--border)',
              overflow: 'hidden',
              zIndex: 1000
            }}
          >
            <div style={{ padding: '16px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f9fafb' }}>
              <h3 style={{ fontWeight: '700', color: 'var(--text-main)', fontSize: '0.95rem' }}>Notifications</h3>
              {unreadCount > 0 && (
                <button 
                  onClick={markAllAsRead}
                  style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: '600', background: 'none' }}
                >
                  Mark all as read
                </button>
              )}
            </div>

            <div style={{ maxHeight: '384px', overflowY: 'auto' }}>
              {notifications.length === 0 ? (
                <div style={{ padding: '32px', textAlign: 'center', color: 'var(--text-muted)' }}>
                  <Bell size={32} style={{ margin: '0 auto 8px', opacity: 0.2 }} />
                  <p style={{ fontSize: '0.875rem' }}>No notifications yet</p>
                </div>
              ) : (
                notifications.map((n) => (
                  <div 
                    key={n._id}
                    style={{ 
                      padding: '16px', 
                      borderBottom: '1px solid var(--border)', 
                      display: 'flex', 
                      gap: '12px',
                      background: !n.read ? 'rgba(46, 125, 50, 0.03)' : 'transparent',
                      transition: 'background 0.2s'
                    }}
                  >
                    <div style={{ marginTop: '2px' }}>{getIcon(n.type)}</div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: '0.875rem', fontWeight: '600', color: '#111827' }}>{n.title}</p>
                      <p style={{ fontSize: '0.75rem', color: '#4b5563', marginTop: '4px', lineHeight: '1.4' }}>{n.message}</p>
                      <p style={{ fontSize: '0.65rem', color: '#9ca3af', marginTop: '8px' }}>
                        {new Date(n.createdAt).toLocaleDateString()} {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div style={{ padding: '12px', textAlign: 'center', background: '#f9fafb', borderTop: '1px solid var(--border)' }}>
              <button 
                onClick={() => setShowDropdown(false)}
                style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '600', background: 'none' }}
              >
                Close
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Real-time Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            style={{
              position: 'fixed',
              bottom: '20px',
              right: '20px',
              width: '300px',
              background: 'white',
              boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
              borderRadius: '12px',
              padding: '16px',
              borderLeft: '4px solid var(--primary)',
              zIndex: 9999,
              display: 'flex',
              gap: '12px'
            }}
          >
            <div style={{ marginTop: '2px' }}>{getIcon(toast.type)}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: '700', fontSize: '0.9rem', marginBottom: '4px', display: 'flex', justifyContent: 'space-between' }}>
                {toast.title}
                <button onClick={() => setToast(null)} style={{ background: 'none', padding: 0 }}><X size={14} /></button>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{toast.message}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NotificationCenter;
