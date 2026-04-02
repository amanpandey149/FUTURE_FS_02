import { Save, X } from 'lucide-react';

const LeadForm = ({ formData, onChange, onSubmit, onCancel, isEdit }) => {
  return (
    <form onSubmit={onSubmit} className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700 p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 transition-colors">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-2">
          <label className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider ml-1">Full Name</label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={onChange}
            className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white dark:focus:bg-gray-600 transition-all outline-none text-gray-800 dark:text-gray-100 font-medium"
            placeholder="e.g. John Doe"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider ml-1">Email Address</label>
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={onChange}
            className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white dark:focus:bg-gray-600 transition-all outline-none text-gray-800 dark:text-gray-100 font-medium"
            placeholder="john@example.com"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider ml-1">Phone Number</label>
          <input
            type="tel"
            name="phone"
            required
            value={formData.phone}
            onChange={onChange}
            className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white dark:focus:bg-gray-600 transition-all outline-none text-gray-800 dark:text-gray-100 font-medium"
            placeholder="+1 (555) 000-0000"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider ml-1">Lead Source</label>
          <select
            name="source"
            value={formData.source}
            onChange={onChange}
            className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white dark:focus:bg-gray-600 transition-all outline-none text-gray-800 dark:text-gray-100 font-bold appearance-none cursor-pointer"
          >
            <option value="Website">Website</option>
            <option value="Referral">Referral</option>
            <option value="Social Media">Social Media</option>
            <option value="Ads">Ads</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider ml-1">Priority Level</label>
          <select
            name="priority"
            value={formData.priority || 'Medium'}
            onChange={onChange}
            className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white dark:focus:bg-gray-600 transition-all outline-none text-gray-800 dark:text-gray-100 font-bold appearance-none cursor-pointer"
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider ml-1">Next Follow-up</label>
          <input
            type="date"
            name="followUpDate"
            value={formData.followUpDate || ''}
            onChange={onChange}
            className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white dark:focus:bg-gray-600 transition-all outline-none text-gray-800 dark:text-gray-100 font-medium"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider ml-1">Current Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={onChange}
            className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white dark:focus:bg-gray-600 transition-all outline-none text-gray-800 dark:text-gray-100 font-bold appearance-none cursor-pointer"
          >
            <option value="New">New</option>
            <option value="Contacted">Contacted</option>
            <option value="Converted">Converted</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider ml-1">Interaction Notes</label>
        <textarea
          name="notes"
          rows="4"
          value={formData.notes}
          onChange={onChange}
          className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white dark:focus:bg-gray-600 transition-all outline-none text-gray-800 dark:text-gray-100 font-medium resize-none"
          placeholder="Record follow-ups, objections, or general feedback..."
        ></textarea>
      </div>

      <div className="flex justify-end space-x-4 pt-4 border-t border-gray-100 dark:border-gray-700">
        <button
          type="button"
          onClick={onCancel}
          className="px-8 py-3 rounded-xl text-gray-600 dark:text-gray-400 font-bold hover:bg-gray-100 dark:hover:bg-gray-700 transition-all flex items-center"
        >
          <X size={18} className="mr-2" />
          Discard
        </button>
        <button
          type="submit"
          className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-200 dark:hover:shadow-none transition-all flex items-center"
        >
          <Save size={18} className="mr-2" />
          {isEdit ? 'Update Lead' : 'Save Lead Information'}
        </button>
      </div>
    </form>
  );
};

export default LeadForm;
