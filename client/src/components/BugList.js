import React from 'react';

const BugList = ({ bugs, onEdit, onDelete, loading }) => {
  if (loading) {
    return <div className="loading">Loading bugs...</div>;
  }

  if (!bugs || bugs.length === 0) {
    return <div className="no-bugs">No bugs reported yet</div>;
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'open': return 'status-open';
      case 'in-progress': return 'status-in-progress';
      case 'resolved': return 'status-resolved';
      default: return 'status-open';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'low': return 'priority-low';
      case 'medium': return 'priority-medium';
      case 'high': return 'priority-high';
      case 'critical': return 'priority-critical';
      default: return 'priority-medium';
    }
  };

  return (
    <div className="bug-list">
      <h2>Reported Bugs ({bugs.length})</h2>
      <div className="bugs-container">
        {bugs.map((bug) => (
          <div key={bug._id} className="bug-card">
            <div className="bug-header">
              <h3 className="bug-title">{bug.title}</h3>
              <div className="bug-meta">
                <span className={`status-badge ${getStatusColor(bug.status)}`}>
                  {bug.status}
                </span>
                <span className={`priority-badge ${getPriorityColor(bug.priority)}`}>
                  {bug.priority}
                </span>
              </div>
            </div>
            
            <p className="bug-description">{bug.description}</p>
            
            <div className="bug-details">
              <div className="detail-item">
                <strong>Reporter:</strong> {bug.reporter}
              </div>
              {bug.assignee && (
                <div className="detail-item">
                  <strong>Assignee:</strong> {bug.assignee}
                </div>
              )}
              <div className="detail-item">
                <strong>Created:</strong> {new Date(bug.createdAt).toLocaleDateString()}
              </div>
            </div>

            {bug.stepsToReproduce && bug.stepsToReproduce.length > 0 && (
              <div className="steps-container">
                <strong>Steps to Reproduce:</strong>
                <ol>
                  {bug.stepsToReproduce.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ol>
              </div>
            )}

            <div className="bug-actions">
              <button 
                onClick={() => onEdit(bug)}
                className="btn-edit"
              >
                Edit
              </button>
              <button 
                onClick={() => onDelete(bug._id)}
                className="btn-delete"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BugList;