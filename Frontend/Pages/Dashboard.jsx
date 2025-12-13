import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { api } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [form, setForm] = useState({ title: '', description: '' });
  const [loading, setLoading] = useState(false);
  const [loadingTasks, setLoadingTasks] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all'); // 'all', 'completed', 'pending'

  const loadTasks = async () => {
    setLoadingTasks(true);
    setError(null);
    try {
      const res = await api.get('/tasks');
      const tasksData = Array.isArray(res.data) ? res.data : [];
      setTasks(tasksData);
      setFilteredTasks(tasksData);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load tasks');
      setTasks([]);
      setFilteredTasks([]);
    } finally {
      setLoadingTasks(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  // Filter and search tasks
  useEffect(() => {
    let filtered = [...tasks];

    // Filter by status
    if (filterStatus === 'completed') {
      filtered = filtered.filter(task => task.completed);
    } else if (filterStatus === 'pending') {
      filtered = filtered.filter(task => !task.completed);
    }

    // Search by title or description
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        task =>
          task.title.toLowerCase().includes(query) ||
          (task.description && task.description.toLowerCase().includes(query))
      );
    }

    setFilteredTasks(filtered);
  }, [tasks, searchQuery, filterStatus]);

  const addTask = async e => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      const res = await api.post('/tasks', form);
      setTasks([res.data, ...tasks]);
      setForm({ title: '', description: '' });
      setSuccess('Task created successfully!');
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create task');
    } finally {
      setLoading(false);
    }
  };

  const toggleTask = async task => {
    try {
      const res = await api.put(`/tasks/${task._id}`, { completed: !task.completed });
      setTasks(tasks.map(t => (t._id === task._id ? res.data : t)));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update task');
    }
  };

  const deleteTask = async task => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }
    try {
      await api.delete(`/tasks/${task._id}`);
      setTasks(tasks.filter(t => t._id !== task._id));
      setSuccess('Task deleted successfully!');
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete task');
    }
  };

  const formatDate = dateString => {
    if (!dateString) return '';
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return dateString;
    }
  };

  return (
    <div>
      <h2 className="page-title">Dashboard</h2>

      <div className="card">
        <h3 style={{ marginBottom: '16px', color: '#111827' }}>Add New Task</h3>
        <form onSubmit={addTask}>
          <input
            type="text"
            placeholder="Task Title"
            value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })}
            required
            disabled={loading}
          />
          <textarea
            placeholder="Task Description (optional)"
            value={form.description}
            onChange={e => setForm({ ...form, description: e.target.value })}
            disabled={loading}
          />
          <button type="submit" disabled={loading} style={{ width: '100%' }}>
            {loading ? (
              <>
                <span className="loading" style={{ marginRight: '8px' }}></span>
                Saving...
              </>
            ) : (
              'Add Task'
            )}
          </button>
          {error && <div className="error">{error}</div>}
          {success && <div className="success">{success}</div>}
        </form>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '16px' }}>
          <h3 style={{ color: '#111827', margin: 0 }}>
            Your Tasks {tasks.length > 0 && `(${tasks.length})`}
          </h3>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <input
              type="text"
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              style={{ padding: '8px 12px', fontSize: '14px', minWidth: '200px' }}
            />
            <select
              value={filterStatus}
              onChange={e => setFilterStatus(e.target.value)}
              style={{ padding: '8px 12px', fontSize: '14px', borderRadius: '6px', border: '2px solid #e5e7eb', cursor: 'pointer' }}
            >
              <option value="all">All Tasks</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>
        {loadingTasks ? (
          <div style={{ textAlign: 'center', padding: '48px' }}>
            <span className="loading" style={{ width: '40px', height: '40px', borderWidth: '4px' }}></span>
            <p style={{ marginTop: '16px', color: '#6b7280' }}>Loading tasks...</p>
          </div>
        ) : tasks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📝</div>
            <p>No tasks yet. Create your first task above!</p>
          </div>
        ) : filteredTasks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <p>No tasks match your search or filter criteria.</p>
          </div>
        ) : (
          <ul className="task-list">
            {filteredTasks.map(task => (
              <li
                key={task._id}
                className={`task-item ${task.completed ? 'completed' : ''}`}
              >
                <div className="task-content">
                  <div className="task-info">
                    <div className={`task-title ${task.completed ? 'completed' : ''}`}>
                      {task.title}
                    </div>
                    {task.description && (
                      <div className="task-description">{task.description}</div>
                    )}
                    {task.createdAt && (
                      <div className="task-date">Created: {formatDate(task.createdAt)}</div>
                    )}
                  </div>
                  <div className="task-actions">
                    <button
                      onClick={() => toggleTask(task)}
                      className={task.completed ? 'secondary' : ''}
                      style={{ fontSize: '12px', padding: '8px 16px' }}
                    >
                      {task.completed ? 'Mark Incomplete' : 'Mark Done'}
                    </button>
                    <button
                      onClick={() => deleteTask(task)}
                      className="danger"
                      style={{ fontSize: '12px', padding: '8px 16px' }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
