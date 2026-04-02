import React from 'react';
import { PlusCircle, RefreshCw, Trash2, CheckCircle2 } from 'lucide-react';

const ActivityTimeline = ({ activities }) => {
  const getIcon = (type) => {
    switch (type) {
      case 'plus': return <PlusCircle size={16} className="text-indigo-500" />;
      case 'refresh': return <RefreshCw size={16} className="text-amber-500" />;
      case 'trash': return <Trash2 size={16} className="text-rose-500" />;
      case 'success': return <CheckCircle2 size={16} className="text-emerald-500" />;
      default: return <PlusCircle size={16} className="text-indigo-500" />;
    }
  };

  const getRelativeTime = (timestamp) => {
    const diff = new Date() - new Date(timestamp);
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return new Date(timestamp).toLocaleDateString();
  };

  return (
    <div className="space-y-6">
      {activities.length > 0 ? (
        activities.map((activity, index) => (
          <div key={activity.id} className="relative flex items-start group">
            {index !== activities.length - 1 && (
              <div className="absolute left-[15px] top-[30px] w-[2px] h-[calc(100%-10px)] bg-gray-100 dark:bg-gray-700"></div>
            )}
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-50 dark:bg-gray-750 flex items-center justify-center z-10 transition-colors group-hover:bg-indigo-50 dark:group-hover:bg-gray-700">
              {getIcon(activity.type)}
            </div>
            <div className="ml-4 flex-1">
              <p className="text-sm font-semibold text-gray-800 dark:text-gray-100 leading-tight">
                {activity.message}
              </p>
              <p className="text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mt-1">
                {getRelativeTime(activity.timestamp)}
              </p>
            </div>
          </div>
        ))
      ) : (
        <div className="py-10 text-center text-gray-400">
          <p className="text-sm">No recent activity recorded.</p>
        </div>
      )}
    </div>
  );
};

export default ActivityTimeline;
