/**
 * Unit Tests — ProductCard & Pagination
 * Run with: npm test
 */

// ── Minimal mocks so tests run without the Next.js runtime ──────────────────
jest.mock('next/link', () => {
  const Link = ({ children, href, ...rest }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  );
  Link.displayName = 'Link';
  return Link;
});

jest.mock('next/image', () => {
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  const Img = (props) => <img {...props} />;
  Img.displayName = 'Image';
  return Img;
});

const React = require('react');
const { render, screen, fireEvent } = require('@testing-library/react');
require('@testing-library/jest-dom');

const ProductCard  = require('../components/ProductCard').default;
const Pagination   = require('../components/Pagination').default;

// ── Mock product fixture ─────────────────────────────────────────────────────
const mockProduct = {
  id: 1,
  title: "Fjallraven - Foldsack No. 1 Backpack",
  price: 109.95,
  category: "men's clothing",
  image: "https://fakestoreapi.com/img/81fAn.jpg",
  rating: { rate: 3.9, count: 120 },
};

// ═══════════════════════════════════════════════════════════════════════════════
// ProductCard Tests
// ═══════════════════════════════════════════════════════════════════════════════
describe('ProductCard', () => {
  test('renders product title', () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText(/Fjallraven/i)).toBeInTheDocument();
  });

  test('renders formatted price', () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText('109.95')).toBeInTheDocument();
  });

  test("renders product category", () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText("men's clothing")).toBeInTheDocument();
  });

  test('renders rating when provided', () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText('3.9')).toBeInTheDocument();
    expect(screen.getByText('(120)')).toBeInTheDocument();
  });

  test('renders product image with correct src', () => {
    render(<ProductCard product={mockProduct} />);
    const img = screen.getByRole('img');
    expect(img).toHaveAttribute('src', mockProduct.image);
    expect(img).toHaveAttribute('alt', mockProduct.title);
  });

  test('card links to correct product detail URL', () => {
    render(<ProductCard product={mockProduct} />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/product/1');
  });
});

// ═══════════════════════════════════════════════════════════════════════════════
// Pagination Tests
// ═══════════════════════════════════════════════════════════════════════════════
describe('Pagination', () => {
  test('renders nothing when totalPages <= 1', () => {
    const { container } = render(
      <Pagination currentPage={1} totalPages={1} onPageChange={jest.fn()} />
    );
    expect(container).toBeEmptyDOMElement();
  });

  test('renders page buttons for multiple pages', () => {
    render(
      <Pagination currentPage={1} totalPages={3} onPageChange={jest.fn()} />
    );
    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  test('marks current page as active', () => {
    render(
      <Pagination currentPage={2} totalPages={3} onPageChange={jest.fn()} />
    );
    const btn2 = screen.getByText('2').closest('button');
    expect(btn2).toHaveClass('active');
  });

  test('calls onPageChange with correct page on click', () => {
    const mockChange = jest.fn();
    render(
      <Pagination currentPage={1} totalPages={3} onPageChange={mockChange} />
    );
    fireEvent.click(screen.getByText('2'));
    expect(mockChange).toHaveBeenCalledWith(2);
  });

  test('prev button is disabled on first page', () => {
    render(
      <Pagination currentPage={1} totalPages={3} onPageChange={jest.fn()} />
    );
    const prevBtn = screen.getByLabelText('Previous page');
    expect(prevBtn).toBeDisabled();
  });

  test('next button is disabled on last page', () => {
    render(
      <Pagination currentPage={3} totalPages={3} onPageChange={jest.fn()} />
    );
    const nextBtn = screen.getByLabelText('Next page');
    expect(nextBtn).toBeDisabled();
  });
});
