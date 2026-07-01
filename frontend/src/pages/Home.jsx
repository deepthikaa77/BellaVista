import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.overlay}>
          <h1 style={styles.heroTitle}>Welcome to Bella Vista</h1>
          <p style={styles.heroSub}>An authentic Italian dining experience</p>
          <div style={styles.heroBtns}>
            <Link to="/reservations" style={styles.btnPrimary}>Reserve a Table</Link>
            <Link to="/menu" style={styles.btnSecondary}>View Menu</Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={styles.features}>
        {[
          { title: 'Authentic Cuisine', desc: 'Traditional Italian recipes passed down through generations.' },
          { title: 'Fine Wines', desc: 'Curated selection of Italian and international wines.' },
          { title: 'Elegant Ambiance', desc: 'A warm and sophisticated dining atmosphere.' },
        ].map(({ title, desc }) => (
          <div key={title} style={styles.featureCard}>
            <h3 style={styles.featureTitle}>{title}</h3>
            <p style={styles.featureDesc}>{desc}</p>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section style={styles.cta}>
        <h2 style={styles.ctaTitle}>Ready for an Unforgettable Evening?</h2>
        <p style={styles.ctaText}>Join us for a memorable dining experience. Book your table today.</p>
        <Link to="/reservations" style={styles.btnPrimary}>Make a Reservation</Link>
      </section>
    </div>
  );
}

const styles = {
  hero: { height: '90vh', background: 'linear-gradient(135deg, #1a1a1a 0%, #2d1f0e 50%, #1a1a1a 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  overlay: { textAlign: 'center', padding: '2rem' },
  heroTitle: { fontFamily: "'Playfair Display', serif", fontSize: '4rem', color: '#c9a84c', marginBottom: '1rem' },
  heroSub: { fontSize: '1.3rem', color: '#ccc', marginBottom: '2.5rem', fontFamily: "'Lato', sans-serif" },
  heroBtns: { display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' },
  btnPrimary: { background: '#c9a84c', color: '#1a1a1a', padding: '0.9rem 2rem', borderRadius: '4px', textDecoration: 'none', fontWeight: '700', fontFamily: "'Lato', sans-serif" },
  btnSecondary: { background: 'transparent', color: '#c9a84c', padding: '0.9rem 2rem', borderRadius: '4px', textDecoration: 'none', fontWeight: '700', border: '2px solid #c9a84c', fontFamily: "'Lato', sans-serif" },
  features: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', padding: '5rem 3rem', background: '#fafafa' },
  featureCard: { textAlign: 'center', padding: '2rem', background: '#fff', borderRadius: '8px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' },
  icon: { fontSize: '3rem' },
  featureTitle: { fontFamily: "'Playfair Display', serif", fontSize: '1.3rem', margin: '1rem 0 0.5rem', color: '#1a1a1a' },
  featureDesc: { color: '#666', lineHeight: '1.6', fontFamily: "'Lato', sans-serif" },
  cta: { background: '#1a1a1a', color: '#fff', textAlign: 'center', padding: '5rem 2rem' },
  ctaTitle: { fontFamily: "'Playfair Display', serif", fontSize: '2.5rem', color: '#c9a84c', marginBottom: '1rem' },
  ctaText: { color: '#aaa', fontSize: '1.1rem', marginBottom: '2rem', fontFamily: "'Lato', sans-serif" },
};
