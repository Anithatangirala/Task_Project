import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login, loading, error, user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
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
    const ok = await login(form.email, form.password);
    if (ok) {
      navigate('/', { replace: true });
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <div className="card" style={{ maxWidth: '400px', width: '100%' }}>
        <h2 className="page-title" style={{ color: '#111827', marginBottom: '24px', fontSize: '28px' }}>
          Login
        </h2>
        <form onSubmit={handleSubmit}>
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
            placeholder="Password"
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
            required
            disabled={loading}
          />
          <button type="submit" disabled={loading} style={{ width: '100%' }}>
            {loading ? (
              <>
                <span className="loading" style={{ marginRight: '8px' }}></span>
                Signing in...
              </>
            ) : (
              'Login'
            )}
          </button>
          {localError && <div className="error">{localError}</div>}
          <div style={{ textAlign: 'center', marginTop: '16px', color: '#6b7280' }}>
            <small>
              No account? <Link to="/register" style={{ color: '#667eea', fontWeight: '500' }}>Register</Link>
            </small>
          </div>
        </form>
      </div>
    </div>
  );
}
