import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { itemCount } = useCart();
  const { pathname, search } = useLocation();
  const params = new URLSearchParams(search);

  // Catalogue links share the /products pathname, so match the category query too.
  const isHomeActive = pathname === '/';
  const isExploreActive = pathname === '/products' && !params.has('category');
  const isPcActive = pathname === '/products' && params.get('category') === 'PC';
  const isPlayStationActive = pathname === '/products' && params.get('category') === 'PS';

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link to="/" className="brand">
          <span className="brand-mark">K</span>
          <span>KHELO<span className="brand-accent">BACHHO</span></span>
        </Link>

        <nav className="main-nav" aria-label="Main navigation">
          <Link to="/" className={isHomeActive ? 'active' : ''} aria-current={isHomeActive ? 'page' : undefined}>Home</Link>
          <Link to="/products" className={isExploreActive ? 'active' : ''} aria-current={isExploreActive ? 'page' : undefined}>Explore Games</Link>
          <Link to="/products?category=PC" className={isPcActive ? 'active' : ''} aria-current={isPcActive ? 'page' : undefined}>PC</Link>
          <Link to="/products?category=PS" className={isPlayStationActive ? 'active' : ''} aria-current={isPlayStationActive ? 'page' : undefined}>PlayStation</Link>
        </nav>

        <div className="nav-actions">
          <Link to="/products" className="nav-search" aria-label="Browse games">⌕</Link>
          <Link to="/cart" className="cart-link" aria-label={`Cart with ${itemCount} items`}>
            ▱ <span>Cart</span><b>{itemCount}</b>
          </Link>
        </div>
      </div>
    </header>
  );
}
