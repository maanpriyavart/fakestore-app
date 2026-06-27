import Head from 'next/head';
import Link from 'next/link';
import axios from 'axios';
import Navbar from '../../components/Navbar';

// ── SSR: fetch single product ────────────────────────────────────────────────
export async function getServerSideProps({ params }) {
  try {
    const res = await axios.get(
      `https://fakestoreapi.com/products/${params.id}`
    );
    return { props: { product: res.data } };
  } catch {
    return { notFound: true };
  }
}

// ── Star Rating Helper ───────────────────────────────────────────────────────
function StarRating({ rate }) {
  const full  = Math.floor(rate);
  const half  = rate % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);

  return (
    <span style={{ color: '#f59e0b', fontSize: '1.1rem' }}>
      {'★'.repeat(full)}
      {half ? '⯨' : ''}
      {'☆'.repeat(empty)}
    </span>
  );
}

// ── Page Component ───────────────────────────────────────────────────────────
export default function ProductDetail({ product }) {
  const { title, price, category, description, image, rating } = product;

  return (
    <>
      <Head>
        <title>{title} — ShopNow</title>
        <meta name="description" content={description?.slice(0, 150)} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <Navbar />

      <main className="detail-page">
        <div className="container">
          {/* ── Breadcrumb ── */}
          <nav aria-label="breadcrumb" style={{ marginBottom: '1.5rem' }}>
            <ol className="breadcrumb" style={{ background: 'none', padding: 0 }}>
              <li className="breadcrumb-item">
                <Link href="/" style={{ color: 'var(--primary)', textDecoration: 'none' }}>
                  ← Back to products
                </Link>
              </li>
              <li
                className="breadcrumb-item active"
                aria-current="page"
                style={{
                  color: 'var(--text-muted)',
                  maxWidth: '260px',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {title}
              </li>
            </ol>
          </nav>

          <div className="row g-4 align-items-start">
            {/* ── Product Image ── */}
            <div className="col-12 col-md-5">
              <div className="detail-img-wrapper">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={image} alt={title} style={{ maxHeight: 300, maxWidth: '100%', objectFit: 'contain' }} />
              </div>
            </div>

            {/* ── Product Info ── */}
            <div className="col-12 col-md-7">
              <div className="detail-info">
                <span className="detail-category">{category}</span>
                <h1 className="detail-title">{title}</h1>

                <div className="detail-price">${price.toFixed(2)}</div>

                {rating && (
                  <div className="detail-rating">
                    <span className="rating-badge">{rating.rate} ★</span>
                    <StarRating rate={rating.rate} />
                    <span className="rating-count">{rating.count} reviews</span>
                  </div>
                )}

                <p className="detail-description">{description}</p>

                <div className="d-flex gap-3 flex-wrap">
                  <button className="btn-primary-custom">
                    🛒 Add to Cart
                  </button>
                  <Link href="/" className="btn-outline-custom">
                    ← Continue Shopping
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          © {new Date().getFullYear()} ShopNow. Powered by{' '}
          <a
            href="https://fakestoreapi.com"
            target="_blank"
            rel="noreferrer"
            style={{ color: '#93c5fd' }}
          >
            FakeStore API
          </a>
        </div>
      </footer>
    </>
  );
}
