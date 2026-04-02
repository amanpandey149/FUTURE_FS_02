import { Link } from 'react-router-dom';
import { LayoutDashboard, Users, UserPlus, Settings } from 'lucide-react';

const Sidebar = () => {
  return (
    <aside className="w-64 bg-indigo-900 dark:bg-gray-950 text-white flex-shrink-0 hidden md:flex flex-col transition-colors duration-300">
      <div className="p-6">
        <h1 className="text-2xl font-bold tracking-tight">Mini CRM</h1>
      </div>
      <nav className="flex-1 px-4 space-y-2">
        <Link to="/" className="flex items-center p-3 hover:bg-indigo-800 dark:hover:bg-indigo-900/50 rounded-lg transition-colors">
          <LayoutDashboard className="mr-3 text-indigo-200 dark:text-indigo-400" size={20} />
          <span>Dashboard</span>
        </Link>
        <Link to="/leads" className="flex items-center p-3 hover:bg-indigo-800 dark:hover:bg-indigo-900/50 rounded-lg transition-colors">
          <Users className="mr-3 text-indigo-200 dark:text-indigo-400" size={20} />
          <span>Leads</span>
        </Link>
        <Link to="/add-lead" className="flex items-center p-3 hover:bg-indigo-800 dark:hover:bg-indigo-900/50 rounded-lg transition-colors">
          <UserPlus className="mr-3 text-indigo-200 dark:text-indigo-400" size={20} />
          <span>Add Lead</span>
        </Link>
      </nav>
      <div className="p-4 border-t border-indigo-800 dark:border-gray-800">
        <Link to="#" className="flex items-center p-3 hover:bg-indigo-800 dark:hover:bg-indigo-900/50 rounded-lg transition-colors">
          <Settings className="mr-3 text-indigo-200 dark:text-indigo-400" size={20} />
          <span>Settings</span>
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;
