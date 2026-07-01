export default function MenuCard({ item, onEdit, onDelete }) {
  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <h3 style={styles.name}>{item.name}</h3>
        <span style={styles.price}>${item.price.toFixed(2)}</span>
      </div>
      <p style={styles.desc}>{item.description}</p>
      <div style={styles.footer}>
        <span style={styles.category}>{item.category}</span>
        {(onEdit || onDelete) && (
          <div style={styles.actions}>
            {onEdit && <button onClick={() => onEdit(item)} style={styles.editBtn}>Edit</button>}
            {onDelete && <button onClick={() => onDelete(item.id)} style={styles.deleteBtn}>Delete</button>}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  card: { background: '#fff', borderRadius: '8px', padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' },
  name: { fontFamily: "'Playfair Display', serif", fontSize: '1.1rem', color: '#1a1a1a', margin: 0 },
  price: { color: '#c9a84c', fontWeight: '700', fontSize: '1.1rem', whiteSpace: 'nowrap', marginLeft: '1rem' },
  desc: { color: '#666', fontSize: '0.9rem', lineHeight: '1.5', margin: '0 0 0.75rem' },
  footer: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  category: { background: '#f5f0e8', color: '#8b6914', fontSize: '0.75rem', padding: '2px 10px', borderRadius: '20px' },
  actions: { display: 'flex', gap: '0.5rem' },
  editBtn: { padding: '0.3rem 0.8rem', background: '#1a1a1a', color: '#c9a84c', border: '1px solid #c9a84c', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem', fontFamily: "'Lato', sans-serif" },
  deleteBtn: { padding: '0.3rem 0.8rem', background: 'transparent', color: '#e53935', border: '1px solid #e53935', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem', fontFamily: "'Lato', sans-serif" },
};
