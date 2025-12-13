import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user: authUser, api, setUser } = useAuth();
  const [user, setLocalUser] = useState(authUser);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [loadingProfile, setLoadingProfile] = useState(true);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const res = await api.get('/profile');
      setLocalUser(res.data);
      setForm({ name: res.data.name || '', email: res.data.email || '', password: '', confirmPassword: '' });
    } catch (err) {
      setError('Failed to load profile');
    } finally {
      setLoadingProfile(false);
    }
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    // Validation
    if (form.password && form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    try {
      const updateData = {
        name: form.name,
        email: form.email,
      };
      if (form.password) {
        updateData.password = form.password;
      }

      const res = await api.put('/profile', updateData);
      setLocalUser(res.data);
      setUser(res.data); // Update auth context
      setIsEditing(false);
      setForm({ ...form, password: '', confirmPassword: '' });
      setSuccess('Profile updated successfully!');
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  if (loadingProfile) {
    return (
      <div className="card">
        <div style={{ textAlign: 'center', padding: '48px' }}>
          <span className="loading" style={{ width: '40px', height: '40px', borderWidth: '4px' }}></span>
          <p style={{ marginTop: '16px', color: '#6b7280' }}>Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="card">
        <p>Profile not found</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="page-title">Profile</h2>
      <div className="card">
        {!isEditing ? (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h3 style={{ color: '#111827' }}>Profile Information</h3>
              <button onClick={() => setIsEditing(true)}>Edit Profile</button>
            </div>
            <div className="profile-info">
              <div className="profile-field">
                <div className="profile-label">Name</div>
                <div className="profile-value">{user.name || 'Not provided'}</div>
              </div>
              <div className="profile-field">
                <div className="profile-label">Email</div>
                <div className="profile-value">{user.email}</div>
              </div>
              {user.createdAt && (
                <div className="profile-field">
                  <div className="profile-label">Member Since</div>
                  <div className="profile-value">
                    {new Date(user.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h3 style={{ color: '#111827' }}>Edit Profile</h3>
              <button className="secondary" onClick={() => {
                setIsEditing(false);
                setForm({ name: user.name || '', email: user.email || '', password: '', confirmPassword: '' });
                setError(null);
              }}>
                Cancel
              </button>
            </div>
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
                placeholder="New Password (leave blank to keep current)"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                disabled={loading}
              />
              {form.password && (
                <input
                  type="password"
                  placeholder="Confirm New Password"
                  value={form.confirmPassword}
                  onChange={e => setForm({ ...form, confirmPassword: e.target.value })}
                  disabled={loading}
                />
              )}
              <button type="submit" disabled={loading} style={{ width: '100%' }}>
                {loading ? (
                  <>
                    <span className="loading" style={{ marginRight: '8px' }}></span>
                    Updating...
                  </>
                ) : (
                  'Update Profile'
                )}
              </button>
              {error && <div className="error">{error}</div>}
              {success && <div className="success">{success}</div>}
            </form>
          </>
        )}
      </div>
    </div>
  );
}
