// --- LEAD OPERATIONS ---
export const getLeads = () => {
  const leads = localStorage.getItem('crm_leads');
  if (!leads) {
    const sampleLeads = [
      { id: '1', name: 'James Wilson', email: 'james.w@techcorp.com', phone: '+1 555-0123', source: 'Website', status: 'New', priority: 'High', followUpDate: '2026-03-20', dateAdded: '2026-03-10T10:00:00Z', notes: 'Interested in enterprise license.' },
      { id: '2', name: 'Sarah Miller', email: 'sarah.m@designhub.io', phone: '+1 555-0124', source: 'Referral', status: 'Contacted', priority: 'Medium', followUpDate: '2026-03-15', dateAdded: '2026-03-11T14:30:00Z', notes: 'Scheduled demo for next Tuesday.' },
      { id: '3', name: 'Robert Chen', email: 'r.chen@globaltrade.net', phone: '+1 555-0125', source: 'Ads', status: 'Converted', priority: 'High', followUpDate: '', dateAdded: '2026-03-11T16:45:00Z', notes: 'Onboarding completed.' },
      { id: '4', name: 'Elena Rodriguez', email: 'elena@startup.ai', phone: '+1 555-0126', source: 'Social Media', status: 'New', priority: 'Low', followUpDate: '2026-03-25', dateAdded: '2026-03-12T09:15:00Z', notes: 'Referred by Sarah.' },
    ];
    saveLeads(sampleLeads);
    return sampleLeads;
  }
  return JSON.parse(leads);
};

export const saveLeads = (leads) => {
  localStorage.setItem('crm_leads', JSON.stringify(leads));
};

export const addLead = (lead) => {
  const leads = getLeads();
  const newLead = { 
    ...lead, 
    id: Date.now().toString(),
    dateAdded: new Date().toISOString()
  };
  leads.push(newLead);
  saveLeads(leads);
  addActivity(`${lead.name} was added as a new lead.`, 'plus');
  addNotification(`New lead: ${lead.name}`, 'info');
  return newLead;
};

export const updateLead = (updatedLead) => {
  const leads = getLeads();
  const index = leads.findIndex((l) => l.id === updatedLead.id);
  if (index !== -1) {
    const oldStatus = leads[index].status;
    leads[index] = updatedLead;
    saveLeads(leads);
    
    if (oldStatus !== updatedLead.status) {
      addActivity(`${updatedLead.name} status updated to ${updatedLead.status}.`, 'refresh');
      if (updatedLead.status === 'Converted') {
        addNotification(`Lead converted: ${updatedLead.name}!`, 'success');
      }
    }
    return true;
  }
  return false;
};

export const deleteLead = (id) => {
  const leads = getLeads();
  const leadToDelete = leads.find(l => l.id === id);
  const filteredLeads = leads.filter((l) => l.id !== id);
  saveLeads(filteredLeads);
  if (leadToDelete) {
    addActivity(`${leadToDelete.name} was removed from the system.`, 'trash');
  }
};

// --- ACTIVITY LOGGING ---
export const getActivities = () => {
  const activities = localStorage.getItem('crm_activities');
  return activities ? JSON.parse(activities) : [];
};

export const addActivity = (message, type) => {
  const activities = getActivities();
  const newActivity = {
    id: Date.now(),
    message,
    type, // 'plus', 'refresh', 'trash', 'success'
    timestamp: new Date().toISOString()
  };
  localStorage.setItem('crm_activities', JSON.stringify([newActivity, ...activities].slice(0, 20)));
};

// --- NOTIFICATIONS ---
export const getNotifications = () => {
  const notifications = localStorage.getItem('crm_notifications');
  return notifications ? JSON.parse(notifications) : [];
};

export const addNotification = (message, type) => {
  const notifications = getNotifications();
  const newNotif = {
    id: Date.now(),
    message,
    type, // 'info', 'success', 'warning'
    read: false,
    timestamp: new Date().toISOString()
  };
  localStorage.setItem('crm_notifications', JSON.stringify([newNotif, ...notifications].slice(0, 10)));
};

export const markNotificationsRead = () => {
  const notifications = getNotifications().map(n => ({ ...n, read: true }));
  localStorage.setItem('crm_notifications', JSON.stringify(notifications));
};

// --- EXPORT UTILITY ---
export const exportLeadsToCSV = () => {
  const leads = getLeads();
  const headers = ['Name', 'Email', 'Phone', 'Source', 'Status', 'Priority', 'Follow-up Date', 'Date Added'];
  const csvContent = [
    headers.join(','),
    ...leads.map(l => [
      `"${l.name}"`,
      `"${l.email}"`,
      `"${l.phone}"`,
      `"${l.source}"`,
      `"${l.status}"`,
      `"${l.priority}"`,
      `"${l.followUpDate || 'N/A'}"`,
      `"${new Date(l.dateAdded).toLocaleDateString()}"`
    ].join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `leads_export_${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// --- USER DATA ---
export const getUserName = () => localStorage.getItem('crm_user_name');
export const setUserName = (name) => localStorage.setItem('crm_user_name', name);
