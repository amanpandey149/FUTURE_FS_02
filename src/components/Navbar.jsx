import { useState, useEffect, useRef } from 'react';
import { Bell, Search, Sun, Moon, LogOut } from 'lucide-react';
import { getNotifications, markNotificationsRead, getUserName, setUserName } from '../utils/localStorageHelper';
import NotificationDropdown from './NotificationDropdown';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';

const Navbar = ({ isDarkMode, toggleDarkMode, user }) => {
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [userName, setUserNameState] = useState('Aman Kumar Pandey');
  const dropdownRef = useRef(null);

  useEffect(() => {
    setNotifications(getNotifications());
    
    // Handle local user name (device-specific)
    const storedName = getUserName();
    if (storedName && storedName.trim() !== "") {
      setUserNameState(storedName.trim());
    } else {
      // Force prompt until a valid name is entered
      setTimeout(() => {
        let name = "";
        while (!name || name.trim() === "") {
          name = window.prompt("Welcome to Mini CRM! Please enter your name to continue:");
          if (name === null) name = ""; 
        }
        const validName = name.trim();
        setUserName(validName);
        setUserNameState(validName);
      }, 500);
    }

    // Add event listener to close dropdown when clicking outside
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  const handleToggleNotifications = () => {
    setShowNotifications(!showNotifications);
  };

  const initial = userName.charAt(0).toUpperCase();

  return (
    <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 h-16 flex items-center justify-between px-6 flex-shrink-0 transition-colors duration-300 z-30">
      <div className="relative w-96 hidden sm:block">
        <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
          <Search size={18} />
        </span>
        <input
          type="text"
          placeholder="Search leads..."
          className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md leading-5 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        />
      </div>
      <div className="flex items-center space-x-4">
        <button 
          onClick={toggleDarkMode}
          className="p-2 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <div className="relative" ref={dropdownRef}>
          <button 
            onClick={handleToggleNotifications}
            className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 focus:outline-none relative"
          >
            <Bell size={20} />
            {notifications.some(n => !n.read) && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 border-2 border-white dark:border-gray-800 rounded-full"></span>
            )}
          </button>
          {showNotifications && (
            <NotificationDropdown 
              notifications={notifications} 
              onMarkRead={() => {
                markNotificationsRead();
                setNotifications(getNotifications());
              }} 
              onClose={() => setShowNotifications(false)} 
            />
          )}
        </div>
        <div className="flex items-center space-x-4 border-l border-gray-200 dark:border-gray-700 pl-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white font-semibold">
              {initial}
            </div>
            <div 
              className="flex flex-col hidden lg:flex cursor-pointer hover:text-indigo-600 transition-colors"
              onClick={() => {
                const newName = window.prompt("Update your name:", userName);
                if (newName && newName.trim() !== "") {
                  const validName = newName.trim();
                  setUserName(validName);
                  setUserNameState(validName);
                }
              }}
              title="Click to update your name"
            >
              <span className="text-sm font-medium text-gray-700 dark:text-gray-200 truncate max-w-[150px]">{userName}</span>
              <span className="text-[10px] text-gray-500 dark:text-gray-400 truncate max-w-[150px]">{user?.email}</span>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="p-2 text-gray-400 hover:text-rose-500 dark:hover:text-rose-400 focus:outline-none transition-colors"
            title="Logout"
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
