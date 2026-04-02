import React from 'react';

const RecentLeads = ({ leads }) => {
  const getStatusStyle = (status) => {
    switch (status) {
      case 'New': return 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400';
      case 'Contacted': return 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400';
      case 'Converted': return 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400';
      default: return 'bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-400';
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full">
        <thead>
          <tr className="border-b border-gray-100 dark:border-gray-700">
            <th className="px-4 py-3 text-left text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">Name</th>
            <th className="px-4 py-3 text-left text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">Status</th>
            <th className="px-4 py-3 text-left text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">Added</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50 dark:divide-gray-750">
          {leads.slice(0, 5).map((lead) => (
            <tr key={lead.id} className="group hover:bg-gray-50/50 dark:hover:bg-gray-700/30 transition-colors">
              <td className="px-4 py-4 whitespace-nowrap">
                <div className="text-sm font-bold text-gray-800 dark:text-gray-100">{lead.name}</div>
                <div className="text-[11px] text-gray-400 dark:text-gray-500 font-medium truncate max-w-[120px]">{lead.email}</div>
              </td>
              <td className="px-4 py-4 whitespace-nowrap">
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${getStatusStyle(lead.status)}`}>
                  {lead.status}
                </span>
              </td>
              <td className="px-4 py-4 whitespace-nowrap">
                <div className="text-[11px] font-bold text-gray-400 dark:text-gray-500">
                  {new Date(lead.dateAdded).toLocaleDateString()}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RecentLeads;
