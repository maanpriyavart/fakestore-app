import { useState, useEffect, useMemo } from 'react';
import Head from 'next/head';
import axios from 'axios';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import Spinner from '../components/Spinner';
import Pagination from '../components/Pagination';

const PRODUCTS_PER_PAGE = 8;

// ── SSR: fetch all products on server ───────────────────────────────────────
export async function getServerSideProps() {
  try {
    const res = await axios.get('https://fakestoreapi.com/products');
    return { props: { products: res.data } };
  } catch (error) {
    console.error('Failed to fetch products:', error);
    return { props: { products: [] } };
  }
}

// ── Page Component ───────────────────────────────────────────────────────────
export default function Home({ products }) {
  const [searchQuery, setSearchQuery]       = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [currentPage, setCurrentPage]       = useState(1);
  const [isFiltering, setIsFiltering]       = useState(false);

  // Extract unique categories
  const categories = useMemo(() => {
    const cats = [...new Set(products.map((p) => p.category))];
    return ['all', ...cats];
  }, [products]);

  // Simulate brief loading state when user types (client-side filtering)
  useEffect(() => {
    setIsFiltering(true);
    const timer = setTimeout(() => setIsFiltering(false), 350);
    return () => clearTimeout(timer);
  }, [searchQuery, activeCategory]);

  // Reset to page 1 on search/category change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, activeCategory]);

  // Filtered products
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch = p.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesCategory =
        activeCategory === 'all' || p.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [products, searchQuery, activeCategory]);

  // Paginate
  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

  return (
    <>
      <Head>
        <title>ShopNow — Product Listing</title>
        <meta name="description" content="Browse our full collection of products." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <Navbar />

      {/* ── Search Bar ── */}
      <div className="search-section">
        <div className="container">
          <div className="search-wrapper">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              className="search-input"
              placeholder="Search products by name…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search products"
            />
            {searchQuery && (
              <button
                className="clear-btn"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>

          {/* ── Category Tabs ── */}
          <div className="category-tabs">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`cat-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* ── Result Summary ── */}
          <p className="results-summary">
            Showing{' '}
            <strong>{filteredProducts.length}</strong> of{' '}
            <strong>{products.length}</strong> products
            {searchQuery && (
              <>
                {' '}for <strong>&ldquo;{searchQuery}&rdquo;</strong>
              </>
            )}
          </p>
        </div>
      </div>

      {/* ── Main Content ── */}
      <main className="container py-4">
        {isFiltering ? (
          <Spinner text="Filtering products…" />
        ) : filteredProducts.length === 0 ? (
          <div className="no-results">
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
            <h4>No products found</h4>
            <p>Try a different search term or browse all categories.</p>
          </div>
        ) : (
          <>
            <div className="row g-3">
              {paginatedProducts.map((product) => (
                <div
                  className="col-6 col-sm-6 col-md-4 col-lg-3"
                  key={product.id}
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={(page) => {
                setCurrentPage(page);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </>
        )}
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
