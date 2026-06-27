import Link from 'next/link';

export default function ProductCard({ product }) {
  const { id, title, price, category, image, rating } = product;

  return (
    <Link href={`/product/${id}`} className="product-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="card-img-wrapper">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt={title} loading="lazy" />
      </div>
      <div className="card-body-custom">
        <span className="card-category">{category}</span>
        <p className="card-title-custom">{title}</p>
        <div className="card-footer-custom">
          <div className="card-price">
            <span>$</span>{price.toFixed(2)}
          </div>
          {rating && (
            <div className="card-rating">
              <span className="star-icon">★</span>
              <span>{rating.rate}</span>
              <span style={{ fontSize: '0.75rem' }}>({rating.count})</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
