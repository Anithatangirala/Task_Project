import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register, loading, error, user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [localError, setLocalError] = useState(null);

  useEffect(() => {
    if (user) {
      navigate('/', { replace: true });
    }
  }, [user, navigate]);

  useEffect(() => {
    setLocalError(error);
  }, [error]);

  const handleSubmit = async e => {
    e.preventDefault();
    setLocalError(null);
    
    // Basic validation
    if (form.password.length < 6) {
      setLocalError('Password must be at least 6 characters long');
      return;
    }

    const ok = await register(form.name, form.email, form.password);
    if (ok) {
      navigate('/', { replace: true });
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <div className="card" style={{ maxWidth: '400px', width: '100%' }}>
        <h2 className="page-title" style={{ color: '#111827', marginBottom: '24px', fontSize: '28px' }}>
          Register
        </h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Name"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            required
            disabled={loading}
          />
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            required
            disabled={loading}
          />
          <input
            type="password"
            placeholder="Password (min 6 characters)"
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
            required
            disabled={loading}
            minLength={6}
          />
          <button type="submit" disabled={loading} style={{ width: '100%' }}>
            {loading ? (
              <>
                <span className="loading" style={{ marginRight: '8px' }}></span>
                Creating account...
              </>
            ) : (
              'Register'
            )}
          </button>
          {localError && <div className="error">{localError}</div>}
          <div style={{ textAlign: 'center', marginTop: '16px', color: '#6b7280' }}>
            <small>
              Already have an account? <Link to="/login" style={{ color: '#667eea', fontWeight: '500' }}>Login</Link>
            </small>
          </div>
        </form>
      </div>
    </div>
  );
}
