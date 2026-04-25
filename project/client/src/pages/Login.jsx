import { Link } from 'react-router-dom';

function Login() {
  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.logo}>✨ Creators Platform</h1>
        <h2 style={styles.title}>Welcome back!</h2>
        <p style={styles.subtitle}>Login functionality coming in the next lesson.</p>
        <Link to="/register" style={styles.link}>← Back to Register</Link>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },
  card: {
    background: '#fff',
    borderRadius: '16px',
    padding: '40px',
    textAlign: 'center',
    maxWidth: '400px',
    width: '90%',
    boxShadow: '0 20px 60px rgba(0,0,0,0.15)'
  },
  logo: { fontSize: '22px', color: '#667eea', marginBottom: '12px' },
  title: { fontSize: '24px', fontWeight: '700', marginBottom: '8px' },
  subtitle: { color: '#718096', marginBottom: '20px' },
  link: { color: '#667eea', fontWeight: '600', fontSize: '14px' }
};

export default Login;
