import React, { useState, useEffect } from 'react';

const priorities = [
  { value: 'critical', label: 'Critical' },
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' }
];

const assignees = [
  { value: 'a', label: 'User A (Frontend)' },
  { value: 'b', label: 'User B (Backend)' },
  { value: 'c', label: 'User C (DevOps)' }
];

const CreateTicketModal = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    ticketName: '',
    description: '',
    priority: '',
    assignee: ''
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { id, value } = e.target;
    const fieldName = id === 'ticket-name' ? 'ticketName' : id;
    
    setFormData(prev => ({
      ...prev,
      [fieldName]: value
    }));
    
    if (errors[fieldName]) {
      setErrors(prev => ({ ...prev, [fieldName]: '' }));
    }
  };

  const handleClose = () => {
    setErrors({});
    setFormData({
      ticketName: '',
      description: '',
      priority: '',
      assignee: ''
    });
    onClose();
  };

  // Keyboard shortcut support
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.ticketName.trim()) {
      newErrors.ticketName = "Ticket name is required";
    }
    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    }
    if (!formData.priority) {
      newErrors.priority = "Priority is required";
    }
    if (!formData.assignee) {
      newErrors.assignee = "Assignee is required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      
      // Auto-focus first error field
      const firstErrorField = Object.keys(newErrors)[0];
      const idMap = {
        ticketName: 'ticket-name',
        description: 'description',
        priority: 'priority',
        assignee: 'assignee'
      };
      const element = document.getElementById(idMap[firstErrorField]);
      if (element) {
        element.focus();
      }
    } else {
      if (onSubmit) {
        onSubmit(formData);
      }
      handleClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-[2px]">
      <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 animate-in fade-in zoom-in duration-200">
        <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Create New Ticket</h2>
            <p className="text-sm text-slate-500 mt-1">Provide details to log the new issue.</p>
          </div>
          <button 
            type="button"
            onClick={handleClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
            aria-label="Close"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-5">
          {/* Ticket Name */}
          <div className="space-y-1.5">
            <label htmlFor="ticket-name" className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
              Ticket Name <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                type="text"
                id="ticket-name"
                value={formData.ticketName}
                onChange={handleChange}
                placeholder="e.g., Fix login bug"
                className={`w-full bg-slate-50 dark:bg-slate-800 rounded-lg py-2.5 px-4 text-sm transition-all outline-none text-slate-900 dark:text-white ${
                  errors.ticketName 
                    ? 'border border-red-500 focus:ring-1 focus:ring-red-500 focus:border-red-500' 
                    : 'border border-slate-300 dark:border-slate-700 focus:ring-1 focus:ring-primary focus:border-primary'
                }`}
              />
              {errors.ticketName && (
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-red-500 text-lg">
                  error
                </span>
              )}
            </div>
            {errors.ticketName && <p className="text-xs text-red-500 font-medium">{errors.ticketName}</p>}
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label htmlFor="description" className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
              Description <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <textarea
                id="description"
                rows="4"
                value={formData.description}
                onChange={handleChange}
                placeholder="Provide detailed steps to reproduce the issue..."
                className={`w-full bg-slate-50 dark:bg-slate-800 rounded-lg py-2.5 px-4 text-sm transition-all outline-none resize-none text-slate-900 dark:text-white ${
                    errors.description 
                      ? 'border border-red-500 focus:ring-1 focus:ring-red-500 focus:border-red-500' 
                      : 'border border-slate-300 dark:border-slate-700 focus:ring-1 focus:ring-primary focus:border-primary'
                }`}
              ></textarea>
              {errors.description && (
                <span className="material-symbols-outlined absolute right-3 top-6 -translate-y-1/2 text-red-500 text-lg">
                  error
                </span>
              )}
            </div>
            {errors.description && <p className="text-xs text-red-500 font-medium">{errors.description}</p>}
          </div>

          {/* Row: Priority & Assign To */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="priority" className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                Priority <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  id="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  className={`w-full bg-slate-50 dark:bg-slate-800 rounded-lg py-2.5 pl-4 pr-10 text-sm appearance-none outline-none text-slate-900 dark:text-white ${
                    errors.priority 
                      ? 'border border-red-500 focus:ring-1 focus:ring-red-500 focus:border-red-500 bg-none' 
                      : 'border border-slate-300 dark:border-slate-700 focus:ring-1 focus:ring-primary focus:border-primary'
                  }`}
                >
                  <option value="" disabled>Select priority</option>
                  {priorities.map(p => (
                    <option key={p.value} value={p.value}>{p.label}</option>
                  ))}
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 pointer-events-none">
                  {errors.priority && (
                    <span className="material-symbols-outlined text-red-500 text-lg">
                      error
                    </span>
                  )}
                </div>
              </div>
              {errors.priority && <p className="text-xs text-red-500 font-medium">{errors.priority}</p>}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="assignee" className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                Assign To <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  id="assignee"
                  value={formData.assignee}
                  onChange={handleChange}
                  className={`w-full bg-slate-50 dark:bg-slate-800 rounded-lg py-2.5 pl-4 pr-10 text-sm appearance-none outline-none text-slate-900 dark:text-white ${
                    errors.assignee 
                      ? 'border border-red-500 focus:ring-1 focus:ring-red-500 focus:border-red-500 bg-none' 
                      : 'border border-slate-300 dark:border-slate-700 focus:ring-1 focus:ring-primary focus:border-primary'
                  }`}
                >
                  <option value="" disabled>Select assignee</option>
                  {assignees.map(a => (
                    <option key={a.value} value={a.value}>{a.label}</option>
                  ))}
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 pointer-events-none">
                  {errors.assignee && (
                    <span className="material-symbols-outlined text-red-500 text-lg">
                      error
                    </span>
                  )}
                </div>
              </div>
              {errors.assignee && <p className="text-xs text-red-500 font-medium">{errors.assignee}</p>}
            </div>
          </div>
        </div>

        <div className="px-6 py-5 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-3 rounded-b-xl">
          <button 
            type="button"
            onClick={handleClose}
            className="px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            Cancel
          </button>
          <button 
            type="submit"
            className="px-5 py-2 text-sm font-semibold text-white bg-primary hover:bg-primary/90 rounded-lg shadow-lg shadow-primary/20 transition-all flex items-center gap-2"
          >
            Create Ticket
          </button>
        </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTicketModal;
