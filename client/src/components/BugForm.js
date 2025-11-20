import React, { useState } from 'react';

const BugForm = ({ onSubmit, initialData = {} }) => {
  // Safely handle initialData that might be null or undefined
  const safeInitialData = initialData || {};
  
  const [formData, setFormData] = useState({
    title: safeInitialData.title || '',
    description: safeInitialData.description || '',
    priority: safeInitialData.priority || 'medium',
    status: safeInitialData.status || 'open',
    reporter: safeInitialData.reporter || '',
    assignee: safeInitialData.assignee || '',
    stepsToReproduce: safeInitialData.stepsToReproduce || [''],
    environment: {
      os: safeInitialData.environment?.os || '',
      browser: safeInitialData.environment?.browser || '',
      version: safeInitialData.environment?.version || ''
    }
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }
    
    if (formData.title.length > 100) {
      newErrors.title = 'Title must be less than 100 characters';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }
    
    // Fixed: Add reporter validation
    if (!formData.reporter.trim()) {
      newErrors.reporter = 'Reporter is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('🔄 Form submitted:', formData);
    
    if (validateForm()) {
      onSubmit(formData);
    } else {
      console.log('❌ Form validation failed:', errors);
    }
  };

  const handleStepChange = (index, value) => {
    const newSteps = [...formData.stepsToReproduce];
    newSteps[index] = value;
    setFormData({ ...formData, stepsToReproduce: newSteps });
  };

  const addStep = () => {
    setFormData({
      ...formData,
      stepsToReproduce: [...formData.stepsToReproduce, '']
    });
  };

  const removeStep = (index) => {
    const newSteps = formData.stepsToReproduce.filter((_, i) => i !== index);
    setFormData({ ...formData, stepsToReproduce: newSteps });
  };

  return (
    <form onSubmit={handleSubmit} className="bug-form">
      <div className="form-group">
        <label htmlFor="title">Title *</label>
        <input
          type="text"
          id="title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className={errors.title ? 'error' : ''}
          placeholder="Enter bug title"
        />
        {errors.title && <span className="error-text">{errors.title}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="description">Description *</label>
        <textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className={errors.description ? 'error' : ''}
          rows="4"
          placeholder="Describe the bug in detail"
        />
        {errors.description && <span className="error-text">{errors.description}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="priority">Priority</label>
          <select
            id="priority"
            value={formData.priority}
            onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
          >
            <option value="open">Open</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="reporter">Reporter *</label>
          <input
            type="text"
            id="reporter"
            value={formData.reporter}
            onChange={(e) => setFormData({ ...formData, reporter: e.target.value })}
            className={errors.reporter ? 'error' : ''}
            placeholder="Your name"
          />
          {errors.reporter && <span className="error-text">{errors.reporter}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="assignee">Assignee</label>
          <input
            type="text"
            id="assignee"
            value={formData.assignee}
            onChange={(e) => setFormData({ ...formData, assignee: e.target.value })}
            placeholder="Who should fix this?"
          />
        </div>
      </div>

      <div className="form-group">
        <label>Steps to Reproduce</label>
        {formData.stepsToReproduce.map((step, index) => (
          <div key={index} className="step-input">
            <input
              type="text"
              value={step}
              onChange={(e) => handleStepChange(index, e.target.value)}
              placeholder={`Step ${index + 1}`}
            />
            {formData.stepsToReproduce.length > 1 && (
              <button type="button" onClick={() => removeStep(index)} className="btn-remove">
                Remove
              </button>
            )}
          </div>
        ))}
        <button type="button" onClick={addStep} className="btn-add">
          Add Step
        </button>
      </div>

      <div className="form-group">
        <label>Environment (Optional)</label>
        <div className="form-row">
          <input
            type="text"
            placeholder="Operating System"
            value={formData.environment.os}
            onChange={(e) => setFormData({
              ...formData,
              environment: { ...formData.environment, os: e.target.value }
            })}
          />
          <input
            type="text"
            placeholder="Browser"
            value={formData.environment.browser}
            onChange={(e) => setFormData({
              ...formData,
              environment: { ...formData.environment, browser: e.target.value }
            })}
          />
          <input
            type="text"
            placeholder="Version"
            value={formData.environment.version}
            onChange={(e) => setFormData({
              ...formData,
              environment: { ...formData.environment, version: e.target.value }
            })}
          />
        </div>
      </div>

      <button type="submit" className="submit-btn">
        {safeInitialData._id ? 'Update Bug' : 'Submit Bug'}
      </button>
    </form>
  );
};

export default BugForm;