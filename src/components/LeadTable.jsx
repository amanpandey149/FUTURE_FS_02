import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Edit2, Trash2, Mail } from 'lucide-react';
import EmailModal from './EmailModal';

const LeadTable = ({ leads, onDelete }) => {
  const [selectedLead, setSelectedLead] = useState(null);

  const getStatusColor = (status) => {
    switch (status) {
      case 'New': return 'bg-yellow-100 text-yellow-700 border border-yellow-200';
      case 'Contacted': return 'bg-indigo-100 text-indigo-700 border border-indigo-200';
      case 'Converted': return 'bg-emerald-100 text-emerald-700 border border-emerald-200';
      default: return 'bg-gray-100 text-gray-700 border border-gray-200';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-900/20';
      case 'Medium': return 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20';
      case 'Low': return 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20';
      default: return 'text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-700';
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden transition-colors duration-300">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-100 dark:divide-gray-700">
          <thead className="bg-gray-50/50 dark:bg-gray-750/30">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">Name</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">Contact</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">Status/Priority</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">Follow-up</th>
              <th className="px-6 py-4 text-right text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-100 dark:divide-gray-700">
            {leads.map((lead) => (
              <tr key={lead.id} className="hover:bg-indigo-50/30 dark:hover:bg-gray-700/50 transition-colors group">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-bold text-gray-800 dark:text-gray-100">{lead.name}</div>
                  <div className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider">{lead.source}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-600 dark:text-gray-300 font-medium">{lead.email}</div>
                  <div className="text-xs text-gray-400 dark:text-gray-500">{lead.phone}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex flex-col space-y-1">
                    <span className={`px-2.5 py-0.5 inline-flex text-[10px] leading-5 font-bold rounded-md w-fit ${getStatusColor(lead.status)}`}>
                      {lead.status}
                    </span>
                    <span className={`px-2 py-0.5 inline-flex text-[9px] leading-4 font-bold rounded uppercase tracking-tighter w-fit ${getPriorityColor(lead.priority || 'Medium')}`}>
                      {lead.priority || 'Medium'}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                    {lead.followUpDate ? new Date(lead.followUpDate).toLocaleDateString() : '—'}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                  <div className="flex justify-end space-x-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => setSelectedLead(lead)}
                      className="text-emerald-500 hover:text-emerald-700 dark:hover:text-emerald-400 p-1.5 hover:bg-emerald-100 dark:hover:bg-emerald-900/30 rounded-lg transition-all"
                    >
                      <Mail size={16} />
                    </button>
                    <Link to={`/edit-lead/${lead.id}`} className="text-indigo-500 hover:text-indigo-700 dark:hover:text-indigo-400 p-1.5 hover:bg-indigo-100 dark:hover:bg-indigo-900/30 rounded-lg transition-all">
                      <Edit2 size={16} />
                    </Link>
                    <button 
                      onClick={() => onDelete(lead.id)}
                      className="text-rose-500 hover:text-rose-700 dark:hover:text-rose-400 p-1.5 hover:bg-rose-100 dark:hover:bg-rose-900/30 rounded-lg transition-all"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedLead && (
        <EmailModal 
          lead={selectedLead} 
          onClose={() => setSelectedLead(null)} 
        />
      )}
    </div>
  );
};

export default LeadTable;
