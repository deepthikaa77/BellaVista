import { useState, useEffect } from 'react';

const CATEGORIES = ['Appetizers', 'Main Courses', 'Desserts'];
const empty = { name: '', description: '', price: '', category: 'Appetizers' };

export default function MenuFormModal({ item, onSave, onClose }) {
  const [form, setForm] = useState(empty);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setForm(item ? { name: item.name, description: item.description, price: item.price, category: item.category } : empty);
    setError('');
  }, [item]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await onSave({ ...form, price: parseFloat(form.price) });
      onClose();
    } catch {
      setError('Failed to save. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={e => e.stopPropagation()}>
        <div style={styles.modalHeader}>
          <h2 style={styles.modalTitle}>{item ? 'Edit Menu Item' : 'Add Menu Item'}</h2>
          <button onClick={onClose} style={styles.closeBtn}>✕</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={styles.field}>
            <label style={styles.label}>Name *</label>
            <input name="name" value={form.name} onChange={handleChange} required style={styles.input} placeholder="e.g. Spaghetti Carbonara" />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Description</label>
            <textarea name="description" value={form.description} onChange={handleChange} rows={3} style={{ ...styles.input, resize: 'vertical' }} placeholder="Describe the dish..." />
          </div>

          <div style={styles.row}>
            <div style={styles.field}>
              <label style={styles.label}>Price ($) *</label>
              <input name="price" type="number" step="0.01" min="0" value={form.price} onChange={handleChange} required style={styles.input} placeholder="0.00" />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Category *</label>
              <select name="category" value={form.category} onChange={handleChange} style={styles.input}>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          {error && <p style={styles.error}>{error}</p>}

          <div style={styles.btnRow}>
            <button type="button" onClick={onClose} style={styles.cancelBtn}>Cancel</button>
            <button type="submit" disabled={loading} style={styles.saveBtn}>
              {loading ? 'Saving...' : item ? 'Update Item' : 'Add Item'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const styles = {
  overlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 },
  modal: { background: '#fff', borderRadius: '10px', padding: '2rem', width: '100%', maxWidth: '500px', margin: '1rem' },
  modalHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' },
  modalTitle: { fontFamily: "'Playfair Display', serif", fontSize: '1.5rem', color: '#1a1a1a', margin: 0 },
  closeBtn: { background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', color: '#666' },
  field: { display: 'flex', flexDirection: 'column', marginBottom: '1rem', flex: 1 },
  row: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' },
  label: { fontSize: '0.85rem', fontWeight: '600', color: '#444', marginBottom: '0.3rem', fontFamily: "'Lato', sans-serif" },
  input: { padding: '0.65rem', border: '1px solid #ddd', borderRadius: '4px', fontSize: '0.95rem', fontFamily: "'Lato', sans-serif", outline: 'none' },
  error: { color: '#c62828', background: '#ffebee', padding: '0.6rem', borderRadius: '4px', fontSize: '0.9rem', marginBottom: '1rem' },
  btnRow: { display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '0.5rem' },
  cancelBtn: { padding: '0.7rem 1.5rem', background: 'transparent', border: '1px solid #ddd', borderRadius: '4px', cursor: 'pointer', fontFamily: "'Lato', sans-serif", color: '#666' },
  saveBtn: { padding: '0.7rem 1.5rem', background: '#c9a84c', color: '#1a1a1a', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: '700', fontFamily: "'Lato', sans-serif" },
};
