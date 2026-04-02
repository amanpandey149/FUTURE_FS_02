import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getLeads, addLead, updateLead } from '../utils/localStorageHelper';
import LeadForm from '../components/LeadForm';

const AddLead = ({ isEdit = false }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    source: 'Website',
    status: 'New',
    notes: ''
  });

  useEffect(() => {
    if (isEdit && id) {
      const leads = getLeads();
      const leadToEdit = leads.find((l) => l.id === id);
      if (leadToEdit) {
        setFormData(leadToEdit);
      } else {
        navigate('/leads');
      }
    }
  }, [isEdit, id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEdit) {
      updateLead(formData);
    } else {
      addLead(formData);
    }
    navigate('/leads');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in zoom-in-95 duration-500">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => navigate('/leads')}
            className="p-3 text-gray-400 dark:text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-white dark:hover:bg-gray-800 rounded-xl transition-all shadow-sm border border-transparent hover:border-gray-100 dark:hover:border-gray-700"
          >
            <ArrowLeft size={24} />
          </button>
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100 tracking-tight">
              {isEdit ? 'Refine Lead Data' : 'New Prospect Acquisition'}
            </h2>
            <p className="text-gray-500 dark:text-gray-400 font-medium">Complete the information below to sync with your pipeline.</p>
          </div>
        </div>
      </div>

      <LeadForm 
        formData={formData} 
        onChange={handleChange} 
        onSubmit={handleSubmit} 
        onCancel={() => navigate('/leads')}
        isEdit={isEdit}
      />
    </div>
  );
};

export default AddLead;
