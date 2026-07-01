import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminLogin } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function AdminLogin() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await adminLogin(form);
      login(res.data.token);
      navigate('/menu');
    } catch {
      setError('Invalid username or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Admin Login</h1>
        <p style={styles.sub}>Bella Vista Management</p>

        <form onSubmit={handleSubmit}>
          <div style={styles.field}>
            <label style={styles.label}>Username</label>
            <input
              value={form.username}
              onChange={e => setForm({ ...form, username: e.target.value })}
              required style={styles.input} placeholder="admin"
            />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              required style={styles.input} placeholder="••••••••"
            />
          </div>

          {error && <p style={styles.error}>{error}</p>}

          <button type="submit" disabled={loading} style={styles.btn}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: '100vh', background: '#1a1a1a', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  card: { background: '#fff', borderRadius: '10px', padding: '2.5rem', width: '100%', maxWidth: '400px', margin: '1rem' },
  title: { fontFamily: "'Playfair Display', serif", fontSize: '2rem', color: '#1a1a1a', margin: '0 0 0.25rem', textAlign: 'center' },
  sub: { color: '#888', textAlign: 'center', marginBottom: '2rem', fontFamily: "'Lato', sans-serif" },
  field: { display: 'flex', flexDirection: 'column', marginBottom: '1rem' },
  label: { fontSize: '0.85rem', fontWeight: '600', color: '#444', marginBottom: '0.3rem', fontFamily: "'Lato', sans-serif" },
  input: { padding: '0.75rem', border: '1px solid #ddd', borderRadius: '4px', fontSize: '1rem', fontFamily: "'Lato', sans-serif", outline: 'none' },
  error: { color: '#c62828', background: '#ffebee', padding: '0.6rem', borderRadius: '4px', fontSize: '0.9rem', marginBottom: '1rem', fontFamily: "'Lato', sans-serif" },
  btn: { width: '100%', padding: '0.85rem', background: '#c9a84c', color: '#1a1a1a', border: 'none', borderRadius: '4px', fontSize: '1rem', fontWeight: '700', cursor: 'pointer', fontFamily: "'Lato', sans-serif" },
};
