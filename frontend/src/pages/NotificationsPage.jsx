import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  Bell,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ArrowRight,
  Check,
  RotateCcw,
} from 'lucide-react';

export default function NotificationsPage() {
  const { isAuthenticated, user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadNotifications = useCallback(async () => {
    if (!isAuthenticated) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await api.notifications.list();
      setNotifications(Array.isArray(res?.notifications) ? res.notifications : []);
    } catch (err) {
      setError(err?.message || 'Unable to load notifications.');
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications, user?.id]);

  const markAllAsRead = async () => {
    setError(null);
    try {
      await api.notifications.markAllRead();
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    } catch (err) {
      setError(err?.message || 'Unable to mark notifications as read.');
    }
  };

  const handleMarkOneRead = async (id) => {
    try {
      await api.notifications.markRead(id);
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, read: true } : n))
      );
    } catch (err) {
      setError(err?.message || 'Unable to update notification status.');
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case 'credit':
        return <Sparkles className="w-4 h-4 text-emerald-600" />;
      case 'warning':
        return <AlertCircle className="w-4 h-4 text-amber-600" />;
      case 'scheme':
        return <Bell className="w-4 h-4 text-[#E8742A]" />;
      case 'verified':
        return <CheckCircle2 className="w-4 h-4 text-sky-600" />;
      default:
        return <Bell className="w-4 h-4 text-[#2B1A12]/55" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 sm:p-6 rounded-3xl bg-[#F4EBE1] border border-[#2B1A12] shadow-[4px_4px_0_#2B1A12]">
        <div>
          <h1 className="text-2xl font-extrabold text-[#2B1A12]">
            Notifications & Alerts
          </h1>
          <p className="text-xs text-[#2B1A12]/70 mt-1">
            Real-time updates regarding scheme changes, benefit disbursements, and document expiry.
          </p>
        </div>

        <button
          onClick={markAllAsRead}
          disabled={loading || notifications.length === 0}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-[#E6D8CC] hover:bg-slate-200 disabled:opacity-50 text-[#2B1A12] transition-colors"
        >
          <Check className="w-3.5 h-3.5" />
          <span>Mark All Read</span>
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{error}</span>
          </div>
          <button
            type="button"
            onClick={loadNotifications}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[#F4EBE1] border border-rose-200 text-rose-700 font-semibold hover:bg-rose-100 shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((k) => (
            <div
              key={k}
              className="h-24 rounded-2xl bg-[#F4EBE1] border border-[#2B1A12] animate-pulse"
            />
          ))}
        </div>
      ) : notifications.length === 0 ? (
        <div className="p-10 text-center rounded-3xl bg-[#F4EBE1] border border-[#2B1A12] text-xs text-[#2B1A12]/70">
          You have no notifications at the moment.
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((n) => (
            <div
              key={n.id}
              onClick={() => !n.read && handleMarkOneRead(n.id)}
              className={`p-5 rounded-2xl border transition-all flex items-start justify-between gap-4 cursor-pointer ${
                !n.read
                  ? 'bg-[#F5B82E]/25/40 border-[#2B1A12] shadow-[4px_4px_0_#2B1A12]'
                  : 'bg-[#F4EBE1] border-[#2B1A12]'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#F4EBE1] shadow-xs border border-[#2B1A12]/15 flex items-center justify-center shrink-0 mt-0.5">
                  {getIcon(n.type)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-[#2B1A12]">{n.title}</h4>
                    {!n.read && <span className="w-2 h-2 rounded-full bg-[#F5B82E] text-[#2B1A12]"></span>}
                  </div>
                  <p className="text-xs text-[#2B1A12]/80 mt-1 leading-relaxed">
                    {n.description}
                  </p>
                  <span className="text-[10px] text-[#2B1A12]/55 mt-2 block">
                    {n.time || 'Recent'} {n.date ? `• ${n.date}` : ''}
                  </span>
                </div>
              </div>

              {n.schemeId && (
                <Link
                  to={`/schemes/${n.schemeId}`}
                  onClick={(e) => e.stopPropagation()}
                  className="shrink-0 p-2 rounded-xl text-[#B84E10] hover:bg-[#FAD0A8]/55/60"
                  title="View Scheme"
                >
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
              {n.documentId && !n.schemeId && (
                <Link
                  to="/documents"
                  onClick={(e) => e.stopPropagation()}
                  className="shrink-0 p-2 rounded-xl text-[#B84E10] hover:bg-[#FAD0A8]/55/60"
                  title="Manage Document"
                >
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
