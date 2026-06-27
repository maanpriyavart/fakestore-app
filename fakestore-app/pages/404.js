import Link from 'next/link';
import Navbar from '../components/Navbar';
import Head from 'next/head';

export default function Custom404() {
  return (
    <>
      <Head><title>404 — Page Not Found | ShopNow</title></Head>
      <Navbar />
      <div style={{ textAlign: 'center', padding: '5rem 1rem' }}>
        <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>🛒</div>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>Page Not Found</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
          The product or page you're looking for doesn't exist.
        </p>
        <Link href="/" className="btn-primary-custom" style={{ textDecoration: 'none' }}>
          ← Go Home
        </Link>
      </div>
    </>
  );
}
