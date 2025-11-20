import React, { useState, useEffect } from 'react';
import BugForm from './components/BugForm';
import BugList from './components/BugList';
import ErrorBoundary from './components/ErrorBoundary';
import './App.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function App() {
  const [bugs, setBugs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [editingBug, setEditingBug] = useState(null);

  useEffect(() => {
    fetchBugs();
  }, []);

  const fetchBugs = async () => {
    setLoading(true);
    setError('');
    try {
      console.log('🔍 Fetching bugs from:', `${API_URL}/bugs`);
      const response = await fetch(`${API_URL}/bugs`);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const result = await response.json();
      console.log('📦 Bugs response:', result);
      if (result.success) {
        setBugs(result.data);
      } else {
        throw new Error(result.message);
      }
    } catch (err) {
      console.error('❌ Error fetching bugs:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateBug = async (bugData) => {
    setError('');
    try {
      console.log('🔄 Creating bug:', bugData);
      const response = await fetch(`${API_URL}/bugs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bugData),
      });
      const result = await response.json();
      console.log('📦 Create bug response:', result);

      if (result.success) {
        setBugs([result.data, ...bugs]);
        alert('Bug created successfully!');
        fetchBugs(); // Refresh the list
      } else {
        throw new Error(result.message);
      }
    } catch (err) {
      console.error('❌ Error creating bug:', err);
      setError(err.message);
    }
  };

  const handleUpdateBug = async (bugId, bugData) => {
    setError('');
    try {
      const response = await fetch(`${API_URL}/bugs/${bugId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bugData),
      });
      const result = await response.json();

      if (result.success) {
        setBugs(bugs.map(bug => bug._id === bugId ? result.data : bug));
        setEditingBug(null);
        alert('Bug updated successfully!');
      } else {
        throw new Error(result.message);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteBug = async (bugId) => {
    if (!window.confirm('Are you sure you want to delete this bug?')) return;
    
    setError('');
    try {
      const response = await fetch(`${API_URL}/bugs/${bugId}`, {
        method: 'DELETE',
      });
      const result = await response.json();

      if (result.success) {
        setBugs(bugs.filter(bug => bug._id !== bugId));
        alert('Bug deleted successfully!');
      } else {
        throw new Error(result.message);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  // Safe handler for setting editing bug
  const handleEditBug = (bug) => {
    if (bug && typeof bug === 'object') {
      setEditingBug(bug);
    } else {
      console.error('Invalid bug data passed to handleEditBug:', bug);
      setEditingBug(null);
    }
  };

  // Safe handler for canceling edit
  const handleCancelEdit = () => {
    setEditingBug(null);
  };

  return (
    <ErrorBoundary>
      <div className="app">
        <header className="app-header">
          <h1>MERN Bug Tracker</h1>
          <p>Track and manage software bugs effectively</p>
        </header>

        <main className="app-main">
          {error && (
            <div className="error-banner">
              Error: {error}
              <button onClick={() => setError('')}>×</button>
            </div>
          )}

          <div className="app-content">
            <section className="form-section">
              <h2>{editingBug ? 'Edit Bug' : 'Report New Bug'}</h2>
              <BugForm
                onSubmit={(data) => 
                  editingBug 
                    ? handleUpdateBug(editingBug._id, data)
                    : handleCreateBug(data)
                }
                // Ensure we never pass null - pass empty object instead
                initialData={editingBug || {}}
              />
              {editingBug && (
                <button onClick={handleCancelEdit} className="btn-cancel">
                  Cancel Edit
                </button>
              )}
            </section>

            <section className="list-section">
              <ErrorBoundary>
                <BugList
                  bugs={bugs}
                  onEdit={handleEditBug} // Use the safe handler
                  onDelete={handleDeleteBug}
                  loading={loading}
                />
              </ErrorBoundary>
            </section>
          </div>
        </main>
      </div>
    </ErrorBoundary>
  );
}

export default App;