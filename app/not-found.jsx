export default function NotFound() {
  return (
    <div style={{ padding: '80px 24px', textAlign: 'center', fontFamily: 'Inter, sans-serif' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '16px', color: '#15324F' }}>404 - Page Not Found</h1>
      <p style={{ color: '#566b7e', marginBottom: '24px' }}>The page you are looking for does not exist.</p>
      <a href="/" style={{ display: 'inline-block', padding: '12px 24px', background: '#087E8B', color: '#fff', borderRadius: '8px', textDecoration: 'none', fontWeight: 700 }}>
        Return Home
      </a>
    </div>
  );
}
