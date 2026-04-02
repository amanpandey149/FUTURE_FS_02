import { Users, UserCheck, Clock, TrendingUp } from 'lucide-react';

const DashboardCards = ({ stats }) => {
  const cards = [
    { title: 'Total Leads', value: stats.total, icon: Users, color: 'bg-blue-500', shadow: 'shadow-blue-100' },
    { title: 'New Leads', value: stats.new, icon: Clock, color: 'bg-yellow-500', shadow: 'shadow-yellow-100' },
    { title: 'Contacted', value: stats.contacted, icon: TrendingUp, color: 'bg-purple-500', shadow: 'shadow-purple-100' },
    { title: 'Converted', value: stats.converted, icon: UserCheck, color: 'bg-green-500', shadow: 'shadow-green-100' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <div key={index} className={`bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 flex items-center transition-all hover:shadow-md dark:hover:bg-gray-750 ${card.shadow} dark:shadow-none`}>
          <div className={`${card.color} p-4 rounded-xl text-white mr-4 shadow-lg`}>
            <card.icon size={24} />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">{card.title}</p>
            <h3 className="text-3xl font-extrabold text-gray-800 dark:text-gray-100">{card.value}</h3>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashboardCards;
