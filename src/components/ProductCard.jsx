import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const add = () => {
    const result = addToCart(product);
    window.dispatchEvent(new CustomEvent('gamevault-toast', { detail: result.message }));
  };
  return <article className="product-card">
    <Link to={`/products/${product.id}`} className="cover-link" aria-label={`View ${product.title}`}>
      <div className="game-cover" style={{ '--cover': product.accent }}>
        <span className="cover-platform">{product.category === 'PS' ? 'PLAYSTATION' : product.category.toUpperCase()}</span>
        <span className="cover-symbol">{product.category === 'Mobile' ? '✦' : product.category === 'PC' ? '⌘' : '△'}</span>
        <strong>{product.art.split('\n').map((line, i) => <span key={i}>{line}</span>)}</strong>
        <span className="cover-edition">{product.format === 'physical' ? 'PHYSICAL EDITION' : 'DIGITAL EDITION'}</span>
      </div>
    </Link>
    <div className="product-info">
      <div className="product-meta"><span>{product.category}</span><span className={product.format === 'physical' ? 'format-physical' : 'format-digital'}>{product.format}</span></div>
      <Link to={`/products/${product.id}`} className="product-title">{product.title}</Link>
      <div className="product-bottom"><div><strong>₹{product.price.toLocaleString('en-IN')}</strong>{product.originalPrice > product.price && <del>₹{product.originalPrice.toLocaleString('en-IN')}</del>}</div><button className="add-icon" onClick={add} disabled={!product.stock} aria-label="Add to cart">+</button></div>
    </div>
  </article>;
}
