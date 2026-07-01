import { useState } from 'react';
import { submitContact } from '../services/api';

const initialForm = { name: '', email: '', message: '' };

export default function Contact() {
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
      await submitContact(form);
      setStatus('Message sent! We will get back to you soon.');
      setForm(initialForm);
    } catch {
      setError('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>Contact Us</h1>
        <p style={styles.sub}>We'd love to hear from you</p>
      </div>

      <div style={styles.container}>
        <div style={styles.info}>
          {[
            { label: 'Address', value: '123 Olive Street, Florence, Italy' },
            { label: 'Phone', value: '+39 055 123 4567' },
            { label: 'Email', value: 'info@bellavista.com' },
            { label: 'Hours', value: 'Mon–Sun: 12:00 PM – 11:00 PM' },
          ].map(({ label, value }) => (
            <div key={label} style={styles.infoItem}>
              <div>
                <p style={styles.infoLabel}>{label}</p>
                <p style={styles.infoValue}>{value}</p>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <h2 style={styles.formTitle}>Send a Message</h2>

          <div style={styles.field}>
            <label style={styles.label}>Name *</label>
            <input name="name" value={form.name} onChange={handleChange} required style={styles.input} />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Email *</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} required style={styles.input} />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Message *</label>
            <textarea name="message" value={form.message} onChange={handleChange} required rows={5} style={{ ...styles.input, resize: 'vertical' }} minLength={10} />
          </div>

          {status && <p style={styles.success}>{status}</p>}
          {error && <p style={styles.errorMsg}>{error}</p>}

          <button type="submit" disabled={loading} style={styles.btn}>
            {loading ? 'Sending...' : 'Send Message'}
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
  container: { display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '3rem', maxWidth: '1000px', margin: '3rem auto', padding: '0 1.5rem 4rem' },
  info: { display: 'flex', flexDirection: 'column', gap: '1.5rem', paddingTop: '1rem' },
  infoItem: { display: 'flex', gap: '1rem', alignItems: 'flex-start' },
  infoIcon: { fontSize: '1.5rem' },
  infoLabel: { fontWeight: '700', color: '#1a1a1a', margin: '0 0 0.2rem', fontFamily: "'Lato', sans-serif" },
  infoValue: { color: '#666', margin: 0, fontFamily: "'Lato', sans-serif" },
  form: { background: '#fff', padding: '2.5rem', borderRadius: '8px', boxShadow: '0 2px 16px rgba(0,0,0,0.08)' },
  formTitle: { fontFamily: "'Playfair Display', serif", fontSize: '1.5rem', color: '#1a1a1a', marginTop: 0, marginBottom: '1.5rem' },
  field: { display: 'flex', flexDirection: 'column', marginBottom: '1rem' },
  label: { fontFamily: "'Lato', sans-serif", fontSize: '0.9rem', color: '#444', marginBottom: '0.4rem', fontWeight: '600' },
  input: { padding: '0.7rem', border: '1px solid #ddd', borderRadius: '4px', fontSize: '1rem', fontFamily: "'Lato', sans-serif", outline: 'none' },
  btn: { width: '100%', padding: '1rem', background: '#c9a84c', color: '#1a1a1a', border: 'none', borderRadius: '4px', fontSize: '1rem', fontWeight: '700', cursor: 'pointer', fontFamily: "'Lato', sans-serif" },
  success: { color: '#2e7d32', background: '#e8f5e9', padding: '0.75rem', borderRadius: '4px', marginBottom: '1rem', fontFamily: "'Lato', sans-serif" },
  errorMsg: { color: '#c62828', background: '#ffebee', padding: '0.75rem', borderRadius: '4px', marginBottom: '1rem', fontFamily: "'Lato', sans-serif" },
};
