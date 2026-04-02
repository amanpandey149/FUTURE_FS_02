import React from 'react';
import { Lightbulb, ExternalLink } from 'lucide-react';

const ProTipCard = () => {
  const handleViewStrategy = () => {
    alert("CRM strategy feature coming soon.");
  };

  return (
    <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 dark:from-indigo-700 dark:to-indigo-950 p-8 rounded-2xl shadow-xl dark:shadow-none text-white flex flex-col justify-between h-full transition-all hover:scale-[1.01] duration-300">
      <div className="space-y-4">
        <div className="flex items-center space-x-3">
          <div className="bg-white/20 p-2 rounded-lg">
            <Lightbulb size={24} className="text-yellow-300" />
          </div>
          <h3 className="text-xl font-bold tracking-tight text-white">Pro Tip</h3>
        </div>
        
        <p className="text-indigo-100 dark:text-indigo-200/80 text-sm leading-relaxed font-medium">
          Leads contacted within the first 5 minutes are up to 9x more likely to convert. Respond quickly to maximize your conversion rate.
        </p>
      </div>

      <div className="mt-8 pt-6 border-t border-indigo-500/30">
        <button
          onClick={handleViewStrategy}
          className="w-full bg-white text-indigo-700 font-bold py-3.5 rounded-xl hover:bg-indigo-50 transition-all flex items-center justify-center group shadow-md hover:shadow-lg active:scale-95"
        >
          View CRM Strategy
          <ExternalLink size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default ProTipCard;
