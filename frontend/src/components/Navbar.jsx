import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { pathname } = useLocation();
  const { isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const links = [
    { to: '/', label: 'Home' },
    { to: '/menu', label: 'Menu' },
    { to: '/reservations', label: 'Reservations' },
    { to: '/contact', label: 'Contact' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.brand}>Bella Vista</Link>
      <div style={styles.links}>
        {links.map(({ to, label }) => (
          <Link key={to} to={to} style={{ ...styles.link, ...(pathname === to ? styles.active : {}) }}>
            {label}
          </Link>
        ))}
        {isAdmin ? (
          <button onClick={handleLogout} style={styles.authBtn}>Logout</button>
        ) : (
          <Link to="/admin/login" style={{ ...styles.link, ...(pathname === '/admin/login' ? styles.active : {}) }}>
            Admin
          </Link>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 3rem', background: '#1a1a1a', position: 'sticky', top: 0, zIndex: 100 },
  brand: { fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', color: '#c9a84c', textDecoration: 'none' },
  links: { display: 'flex', gap: '2rem', alignItems: 'center' },
  link: { color: '#ccc', textDecoration: 'none', fontFamily: "'Lato', sans-serif", fontSize: '1rem', transition: 'color 0.2s' },
  active: { color: '#c9a84c', borderBottom: '2px solid #c9a84c', paddingBottom: '2px' },
  authBtn: { background: 'transparent', border: '1px solid #c9a84c', color: '#c9a84c', padding: '0.4rem 1rem', borderRadius: '4px', cursor: 'pointer', fontFamily: "'Lato', sans-serif", fontSize: '0.95rem' },
};
