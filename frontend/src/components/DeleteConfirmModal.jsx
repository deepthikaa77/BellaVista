export default function DeleteConfirmModal({ itemName, onConfirm, onClose }) {
  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={e => e.stopPropagation()}>
        <h3 style={styles.title}>Delete Menu Item</h3>
        <p style={styles.msg}>Are you sure you want to delete <strong>"{itemName}"</strong>? This cannot be undone.</p>
        <div style={styles.btnRow}>
          <button onClick={onClose} style={styles.cancelBtn}>Cancel</button>
          <button onClick={onConfirm} style={styles.deleteBtn}>Yes, Delete</button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  overlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 },
  modal: { background: '#fff', borderRadius: '10px', padding: '2rem', width: '100%', maxWidth: '400px', margin: '1rem', textAlign: 'center' },
  icon: { fontSize: '3rem', marginBottom: '0.5rem' },
  title: { fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', color: '#1a1a1a', margin: '0 0 0.75rem' },
  msg: { color: '#555', fontFamily: "'Lato', sans-serif", lineHeight: '1.6', marginBottom: '1.5rem' },
  btnRow: { display: 'flex', gap: '1rem', justifyContent: 'center' },
  cancelBtn: { padding: '0.7rem 1.5rem', background: 'transparent', border: '1px solid #ddd', borderRadius: '4px', cursor: 'pointer', fontFamily: "'Lato', sans-serif", color: '#666' },
  deleteBtn: { padding: '0.7rem 1.5rem', background: '#e53935', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: '700', fontFamily: "'Lato', sans-serif" },
};
