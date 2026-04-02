import React from 'react';
import { Bell, CheckCircle2, Info, AlertTriangle, Clock } from 'lucide-react';

const NotificationDropdown = ({ notifications, onMarkRead, onClose }) => {
  const getIcon = (type) => {
    switch (type) {
      case 'success': return <CheckCircle2 size={16} className="text-emerald-500" />;
      case 'info': return <Info size={16} className="text-indigo-500" />;
      case 'warning': return <AlertTriangle size={16} className="text-amber-500" />;
      default: return <Bell size={16} className="text-gray-400" />;
    }
  };

  const getRelativeTime = (timestamp) => {
    const diff = new Date() - new Date(timestamp);
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    return new Date(timestamp).toLocaleDateString();
  };

  return (
    <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
      <div className="p-4 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
        <h3 className="font-bold text-gray-800 dark:text-gray-100">Notifications</h3>
        <button 
          onClick={onMarkRead}
          className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 uppercase tracking-widest"
        >
          Mark all as read
        </button>
      </div>
      <div className="max-h-96 overflow-y-auto">
        {notifications.length > 0 ? (
          notifications.map((notif) => (
            <div 
              key={notif.id} 
              className={`p-4 border-b border-gray-50 dark:border-gray-750 flex items-start space-x-3 transition-colors hover:bg-gray-50 dark:hover:bg-gray-700/50 ${!notif.read ? 'bg-indigo-50/30 dark:bg-indigo-900/10' : ''}`}
            >
              <div className="mt-0.5">{getIcon(notif.type)}</div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{notif.message}</p>
                <div className="flex items-center mt-1 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                  <Clock size={10} className="mr-1" />
                  {getRelativeTime(notif.timestamp)}
                </div>
              </div>
              {!notif.read && (
                <div className="w-2 h-2 rounded-full bg-indigo-600 mt-2"></div>
              )}
            </div>
          ))
        ) : (
          <div className="py-12 text-center">
            <Bell size={32} className="mx-auto text-gray-200 dark:text-gray-700 mb-2" />
            <p className="text-sm text-gray-400">All caught up!</p>
          </div>
        )}
      </div>
      <div className="p-3 bg-gray-50 dark:bg-gray-900/50 text-center">
        <button className="text-sm font-bold text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200">
          View all notifications
        </button>
      </div>
    </div>
  );
};

export default NotificationDropdown;
