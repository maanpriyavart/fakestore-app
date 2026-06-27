import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="navbar-custom">
      <div className="container">
        <Link href="/" style={{ textDecoration: 'none' }}>
          <span className="navbar-brand-text">
            🛍️ ShopNow
          </span>
          <span className="navbar-tagline">— your everyday store</span>
        </Link>
      </div>
    </nav>
  );
}
