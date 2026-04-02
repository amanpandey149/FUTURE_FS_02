import { useState, useEffect } from 'react';
import { LayoutDashboard, History, TrendingUp, Filter, Download } from 'lucide-react';
import { getLeads, getActivities, exportLeadsToCSV } from '../utils/localStorageHelper';
import DashboardCards from '../components/DashboardCards';
import ProTipCard from '../components/ProTipCard';
import LeadChart from '../components/LeadChart';
import ActivityTimeline from '../components/ActivityTimeline';
import RecentLeads from '../components/RecentLeads';

const Dashboard = () => {
  const [leads, setLeads] = useState([]);
  const [activities, setActivities] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    new: 0,
    contacted: 0,
    converted: 0,
  });

  useEffect(() => {
    const allLeads = getLeads();
    setLeads(allLeads);
    setActivities(getActivities());
    
    setStats({
      total: allLeads.length,
      new: allLeads.filter((l) => l.status === 'New').length,
      contacted: allLeads.filter((l) => l.status === 'Contacted').length,
      converted: allLeads.filter((l) => l.status === 'Converted').length,
    });
  }, []);

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-700">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100 tracking-tight">Intelligence Dashboard</h2>
          <p className="text-gray-500 dark:text-gray-400 font-medium mt-1">Holistic view of your sales pipeline and engagement velocity.</p>
        </div>
        <div className="flex items-center space-x-3">
          <button 
            onClick={exportLeadsToCSV}
            className="flex items-center space-x-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 px-4 py-2.5 rounded-xl text-sm font-bold text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-750 transition-all shadow-sm"
          >
            <Download size={18} />
            <span>Generate Report</span>
          </button>
        </div>
      </div>

      {/* Primary Stats */}
      <DashboardCards stats={stats} />

      {/* Analytics Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Main Analytics Section */}
        <div className="xl:col-span-2 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 transition-all">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-lg">
                    <TrendingUp size={20} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">Pipeline Distribution</h3>
                </div>
              </div>
              <LeadChart data={leads} type="status" />
            </div>

            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 transition-all">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-lg">
                    <Filter size={20} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">Traffic Origins</h3>
                </div>
              </div>
              <LeadChart data={leads} type="source" />
            </div>
          </div>

          {/* Recent Leads Table */}
          <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 transition-all">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">Fresh Prospects</h3>
              <button className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 uppercase tracking-widest">
                View All Leads
              </button>
            </div>
            <RecentLeads leads={leads} />
          </div>
        </div>

        {/* Sidebar Analytics Section */}
        <div className="space-y-8">
          <ProTipCard />
          
          <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 transition-all h-full">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-gray-50 dark:bg-gray-750 text-gray-500 dark:text-gray-400 rounded-lg">
                  <History size={20} />
                </div>
                <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">Operational Pulse</h3>
              </div>
            </div>
            <ActivityTimeline activities={activities} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
