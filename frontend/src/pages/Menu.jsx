import { useState, useEffect } from 'react';
import { getMenuItems, createMenuItem, updateMenuItem, deleteMenuItem } from '../services/api';
import { useAuth } from '../context/AuthContext';
import MenuCard from '../components/MenuCard';
import MenuFormModal from '../components/MenuFormModal';
import DeleteConfirmModal from '../components/DeleteConfirmModal';

const CATEGORIES = ['All', 'Appetizers', 'Main Courses', 'Desserts'];

export default function Menu() {
  const { isAdmin } = useAuth();
  const [items, setItems] = useState([]);
  const [active, setActive] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // modal state
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);       // null = add mode, object = edit mode
  const [deleteTarget, setDeleteTarget] = useState(null); // { id, name }

  const fetchItems = () => {
    setLoading(true);
    getMenuItems()
      .then(res => setItems(res.data))
      .catch(() => setError('Failed to load menu.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchItems(); }, []);

  const handleSave = async (formData) => {
    if (editItem) {
      await updateMenuItem(editItem.id, formData);
    } else {
      await createMenuItem(formData);
    }
    fetchItems();
  };

  const handleDeleteConfirm = async () => {
    await deleteMenuItem(deleteTarget.id);
    setDeleteTarget(null);
    fetchItems();
  };

  const openAdd = () => { setEditItem(null); setShowForm(true); };
  const openEdit = (item) => { setEditItem(item); setShowForm(true); };

  const filtered = active === 'All' ? items : items.filter(i => i.category === active);

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>Our Menu</h1>
        <p style={styles.sub}>Crafted with passion, served with love</p>
      </div>

      <div style={styles.toolbar}>
        <div style={styles.filters}>
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setActive(cat)}
              style={{ ...styles.filterBtn, ...(active === cat ? styles.filterActive : {}) }}>
              {cat}
            </button>
          ))}
        </div>
        {isAdmin && <button onClick={openAdd} style={styles.addBtn}>+ Add Menu Item</button>}
      </div>

      {loading && <p style={styles.msg}>Loading menu...</p>}
      {error && <p style={{ ...styles.msg, color: 'red' }}>{error}</p>}
      {!loading && filtered.length === 0 && <p style={styles.msg}>No items in this category.</p>}

      <div style={styles.grid}>
        {filtered.map(item => (
          <MenuCard
            key={item.id}
            item={item}
            onEdit={isAdmin ? openEdit : null}
            onDelete={isAdmin ? (id) => setDeleteTarget({ id, name: item.name }) : null}
          />
        ))}
      </div>

      {showForm && (
        <MenuFormModal
          item={editItem}
          onSave={handleSave}
          onClose={() => setShowForm(false)}
        />
      )}

      {deleteTarget && (
        <DeleteConfirmModal
          itemName={deleteTarget.name}
          onConfirm={handleDeleteConfirm}
          onClose={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}

const styles = {
  page: { minHeight: '100vh', background: '#fafafa' },
  header: { background: '#1a1a1a', padding: '4rem 2rem', textAlign: 'center' },
  title: { fontFamily: "'Playfair Display', serif", fontSize: '3rem', color: '#c9a84c', margin: 0 },
  sub: { color: '#aaa', marginTop: '0.5rem', fontFamily: "'Lato', sans-serif" },
  toolbar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 3rem', flexWrap: 'wrap', gap: '1rem' },
  filters: { display: 'flex', gap: '0.75rem', flexWrap: 'wrap' },
  filterBtn: { padding: '0.6rem 1.5rem', border: '2px solid #c9a84c', background: 'transparent', color: '#c9a84c', borderRadius: '25px', cursor: 'pointer', fontFamily: "'Lato', sans-serif", fontSize: '0.95rem' },
  filterActive: { background: '#c9a84c', color: '#1a1a1a', fontWeight: '700' },
  addBtn: { padding: '0.7rem 1.5rem', background: '#c9a84c', color: '#1a1a1a', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: '700', fontFamily: "'Lato', sans-serif", fontSize: '0.95rem' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem', padding: '0 3rem 4rem' },
  msg: { textAlign: 'center', padding: '2rem', color: '#666', fontFamily: "'Lato', sans-serif" },
};
