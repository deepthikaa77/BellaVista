export default function Footer() {
  return (
    <footer style={styles.footer}>
      <p style={styles.brand}>Bella Vista</p>
      <p style={styles.text}>123 Olive Street, Florence, Italy &nbsp;|&nbsp; +39 055 123 4567 &nbsp;|&nbsp; info@bellavista.com</p>
      <p style={styles.copy}>© {new Date().getFullYear()} Bella Vista. All rights reserved.</p>
    </footer>
  );
}

const styles = {
  footer: { background: '#1a1a1a', color: '#aaa', textAlign: 'center', padding: '2rem', marginTop: 'auto' },
  brand: { fontFamily: "'Playfair Display', serif", color: '#c9a84c', fontSize: '1.4rem', marginBottom: '0.5rem' },
  text: { fontSize: '0.9rem', marginBottom: '0.5rem' },
  copy: { fontSize: '0.8rem', color: '#666' },
};
