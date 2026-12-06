'use client';

import React, { useState, useEffect } from 'react';
import { Bell, Check, ShieldCheck, UserCheck, AlertCircle, Clock, Trash2 } from 'lucide-react';
import { notificationService } from '../services/notificationService';

export default function NotificationBell() {
  const [alerts, setAlerts] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  const loadAlerts = async () => {
    const list = await notificationService.fetchNotificationsFromDb();
    setAlerts(list || []);
  };

  useEffect(() => {
    loadAlerts();

    const handleNew = () => {
      setAlerts(notificationService.getNotificationAlerts());
    };
    const handleRead = () => {
      setAlerts(notificationService.getNotificationAlerts());
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('smartfix_new_notification', handleNew);
      window.addEventListener('smartfix_notifications_read', handleRead);
    }

    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('smartfix_new_notification', handleNew);
        window.removeEventListener('smartfix_notifications_read', handleRead);
      }
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const unreadCount = alerts.filter((a) => !a.read).length;

  const handleToggle = () => {
    if (!isOpen && unreadCount > 0) {
      notificationService.markAlertsAsRead();
    }
    setIsOpen(!isOpen);
  };

  const handleClear = async () => {
    await notificationService.clearAllNotifications();
    setAlerts([]);
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={handleToggle}
        className="relative p-2 rounded-xl bg-white hover:bg-[#B9E4E8]/30 dark:bg-[#0b2438] dark:hover:bg-[#0d2a42] border border-[#167D8D]/25 dark:border-[#167D8D]/35 text-[#071B2B]/75 hover:text-[#071B2B] dark:text-[#EEEEEE]/80 dark:hover:text-[#EEEEEE] transition"
        title="Platform Notification Alerts"
      >
        <Bell className="w-4 h-4" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-[#EEEEEE] text-[9px] font-black flex items-center justify-center animate-pulse">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          {/* Backdrop on click outside */}
          <div
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-40"
          />

          <div className="absolute right-0 mt-2 w-80 sm:w-96 max-w-[calc(100vw-2rem)] bg-white/95 dark:bg-[#0b2438]/95 backdrop-blur-xl border border-[#167D8D]/25 dark:border-[#167D8D]/35 rounded-2xl shadow-2xl z-50 overflow-hidden animate-in fade-in zoom-in-95">
            
            <div className="p-3.5 border-b border-[#071B2B]/10 dark:border-[#B9E4E8]/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-[#167D8D] dark:text-[#B9E4E8]" />
                <span className="text-xs font-black text-[#071B2B] dark:text-[#EEEEEE]">Platform Notification Alerts</span>
              </div>
              <div className="flex items-center gap-2">
                {alerts.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="text-[10px] text-[#071B2B]/60 dark:text-[#B9E4E8]/70 hover:text-rose-600 dark:hover:text-rose-400 flex items-center gap-1 transition"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Clear</span>
                  </button>
                )}
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#EEEEEE] dark:bg-[#071B2B] text-[#071B2B] dark:text-[#B9E4E8] font-bold">
                  {alerts.length} Total
                </span>
              </div>
            </div>

            <div className="max-h-80 overflow-y-auto divide-y divide-[#071B2B]/10 dark:divide-[#B9E4E8]/10 text-xs">
              {alerts.length === 0 ? (
                <div className="p-8 text-center text-[#071B2B]/60 dark:text-[#B9E4E8]/60 space-y-1">
                  <Check className="w-6 h-6 mx-auto text-[#167D8D]/50 dark:text-[#B9E4E8]/50 mb-2" />
                  <p className="font-bold text-[#071B2B] dark:text-[#EEEEEE]">All caught up!</p>
                  <p className="text-[11px] text-[#071B2B]/60 dark:text-[#B9E4E8]/60">Partner verification alerts and system notices will display here.</p>
                </div>
              ) : (
                alerts.map((alert) => (
                  <div
                    key={alert.id}
                    className={`p-3 space-y-1 transition ${
                      !alert.read ? 'bg-[#B9E4E8]/25 dark:bg-[#167D8D]/20' : 'hover:bg-[#EEEEEE]/70 dark:hover:bg-[#071B2B]/60'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 font-bold text-[#071B2B] dark:text-[#EEEEEE]">
                        {alert.type === 'PARTNER_VERIFIED' ? (
                          <ShieldCheck className="w-3.5 h-3.5 text-[#167D8D] dark:text-[#B9E4E8]" />
                        ) : alert.type === 'NEW_USER_REGISTRATION' || alert.type === 'NEW_ADMIN_REGISTRATION' ? (
                          <UserCheck className="w-3.5 h-3.5 text-[#167D8D] dark:text-[#B9E4E8]" />
                        ) : (
                          <Bell className="w-3.5 h-3.5 text-[#167D8D] dark:text-[#B9E4E8]" />
                        )}
                        <span>{alert.title || 'Platform Notice'}</span>
                      </div>
                      <span className="text-[10px] text-[#071B2B]/55 dark:text-[#B9E4E8]/60 font-mono">
                        {new Date(alert.timestamp || alert.created_at || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>

                    <p className="text-[11px] text-[#071B2B]/75 dark:text-[#EEEEEE]/80 leading-relaxed">
                      {alert.message}
                    </p>

                    {alert.code && (
                      <div className="mt-1 inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#EEEEEE] dark:bg-[#071B2B] border border-[#167D8D]/30 text-[10px] text-[#167D8D] dark:text-[#B9E4E8] font-mono font-bold">
                        <span>OTP: {alert.code}</span>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

          </div>
        </>
      )}
    </div>
  );
}
