import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Plus, Download } from 'lucide-react';
import { getLeads, deleteLead, exportLeadsToCSV } from '../utils/localStorageHelper';
import LeadTable from '../components/LeadTable';

const Leads = () => {
  const [leads, setLeads] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    loadLeads();
  }, []);

  const loadLeads = () => {
    setLeads(getLeads());
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      deleteLead(id);
      loadLeads();
    }
  };

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch = lead.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          lead.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || lead.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-700">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100 tracking-tight">Lead Portfolio</h2>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Manage and track your client pipeline.</p>
        </div>
        <div className="flex items-center space-x-3">
          <button 
            onClick={exportLeadsToCSV}
            className="flex items-center space-x-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 px-4 py-3 rounded-xl text-sm font-bold text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-750 transition-all shadow-sm"
          >
            <Download size={18} />
            <span>Export CSV</span>
          </button>
          <Link 
            to="/add-lead" 
            className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 dark:shadow-none flex items-center"
          >
            <Plus size={20} className="mr-2" />
            Acquire New Lead
          </Link>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-colors">
        <div className="relative flex-1 max-w-xl">
          <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-400 dark:text-gray-500">
            <Search size={20} />
          </span>
          <input
            type="text"
            placeholder="Search by name or email address..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white dark:focus:bg-gray-650 transition-all outline-none text-gray-800 dark:text-gray-100 font-medium"
          />
        </div>
        <div className="flex items-center space-x-3">
          <div className="bg-gray-100 dark:bg-gray-700 p-2 rounded-lg text-gray-400 dark:text-gray-500">
            <Filter size={20} />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 text-sm font-bold text-gray-700 dark:text-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none cursor-pointer appearance-none"
          >
            <option value="All">All Pipelines</option>
            <option value="New">New Leads</option>
            <option value="Contacted">Contacted</option>
            <option value="Converted">Converted</option>
          </select>
        </div>
      </div>

      {filteredLeads.length > 0 ? (
        <LeadTable leads={filteredLeads} onDelete={handleDelete} />
      ) : (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 py-20 text-center flex flex-col items-center transition-colors">
          <div className="w-20 h-20 bg-gray-50 dark:bg-gray-750 rounded-full flex items-center justify-center mb-6">
            <Search size={32} className="text-gray-300 dark:text-gray-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-1">No leads found</h3>
          <p className="text-gray-400 dark:text-gray-500">Try adjusting your search or filters to find what you're looking for.</p>
        </div>
      )}
    </div>
  );
};

export default Leads;
