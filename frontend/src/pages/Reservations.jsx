import { useState } from 'react';
import { createReservation } from '../services/api';

const initialForm = {
  firstName: '', lastName: '', email: '', phone: '',
  date: '', time: '', partySize: '', occasion: '', specialRequests: ''
};

export default function Reservations() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setStatus('');
    try {
      await createReservation({ ...form, partySize: Number(form.partySize) });
      setStatus('Reservation confirmed! We look forward to seeing you.');
      setForm(initialForm);
    } catch {
      setError('Failed to submit reservation. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>Reserve a Table</h1>
        <p style={styles.sub}>Book your perfect dining experience</p>
      </div>

      <div style={styles.container}>
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.row}>
            <div style={styles.field}>
              <label style={styles.label}>First Name *</label>
              <input name="firstName" value={form.firstName} onChange={handleChange} required style={styles.input} />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Last Name *</label>
              <input name="lastName" value={form.lastName} onChange={handleChange} required style={styles.input} />
            </div>
          </div>

          <div style={styles.row}>
            <div style={styles.field}>
              <label style={styles.label}>Email *</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} required style={styles.input} />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Phone *</label>
              <input name="phone" value={form.phone} onChange={handleChange} required style={styles.input} />
            </div>
          </div>

          <div style={styles.row}>
            <div style={styles.field}>
              <label style={styles.label}>Date *</label>
              <input name="date" type="date" value={form.date} onChange={handleChange} required style={styles.input} min={new Date().toISOString().split('T')[0]} />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Time *</label>
              <input name="time" type="time" value={form.time} onChange={handleChange} required style={styles.input} />
            </div>
          </div>

          <div style={styles.row}>
            <div style={styles.field}>
              <label style={styles.label}>Party Size *</label>
              <input name="partySize" type="number" min="1" max="20" value={form.partySize} onChange={handleChange} required style={styles.input} />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Occasion</label>
              <select name="occasion" value={form.occasion} onChange={handleChange} style={styles.input}>
                <option value="">Select occasion</option>
                {['Birthday', 'Anniversary', 'Business Dinner', 'Date Night', 'Other'].map(o => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </div>
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Special Requests</label>
            <textarea name="specialRequests" value={form.specialRequests} onChange={handleChange} rows={3} style={{ ...styles.input, resize: 'vertical' }} />
          </div>

          {status && <p style={styles.success}>{status}</p>}
          {error && <p style={styles.errorMsg}>{error}</p>}

          <button type="submit" disabled={loading} style={styles.btn}>
            {loading ? 'Submitting...' : 'Confirm Reservation'}
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: '100vh', background: '#fafafa' },
  header: { background: '#1a1a1a', padding: '4rem 2rem', textAlign: 'center' },
  title: { fontFamily: "'Playfair Display', serif", fontSize: '3rem', color: '#c9a84c', margin: 0 },
  sub: { color: '#aaa', marginTop: '0.5rem', fontFamily: "'Lato', sans-serif" },
  container: { maxWidth: '700px', margin: '3rem auto', padding: '0 1.5rem 4rem' },
  form: { background: '#fff', padding: '2.5rem', borderRadius: '8px', boxShadow: '0 2px 16px rgba(0,0,0,0.08)' },
  row: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' },
  field: { display: 'flex', flexDirection: 'column', marginBottom: '1rem' },
  label: { fontFamily: "'Lato', sans-serif", fontSize: '0.9rem', color: '#444', marginBottom: '0.4rem', fontWeight: '600' },
  input: { padding: '0.7rem', border: '1px solid #ddd', borderRadius: '4px', fontSize: '1rem', fontFamily: "'Lato', sans-serif", outline: 'none' },
  btn: { width: '100%', padding: '1rem', background: '#c9a84c', color: '#1a1a1a', border: 'none', borderRadius: '4px', fontSize: '1rem', fontWeight: '700', cursor: 'pointer', fontFamily: "'Lato', sans-serif", marginTop: '0.5rem' },
  success: { color: '#2e7d32', background: '#e8f5e9', padding: '0.75rem', borderRadius: '4px', marginBottom: '1rem', fontFamily: "'Lato', sans-serif" },
  errorMsg: { color: '#c62828', background: '#ffebee', padding: '0.75rem', borderRadius: '4px', marginBottom: '1rem', fontFamily: "'Lato', sans-serif" },
};
