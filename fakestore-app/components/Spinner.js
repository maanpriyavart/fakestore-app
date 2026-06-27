export default function Spinner({ text = 'Loading products...' }) {
  return (
    <div className="spinner-overlay">
      <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
        <span className="visually-hidden">Loading...</span>
      </div>
      <p>{text}</p>
    </div>
  );
}
