import { Link } from 'react-router-dom';
import products from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const featured = [products[7], products[14], products[1], products[8]];
  return <main>
    <section className="hero container">
      <div className="hero-copy">
        <span className="eyebrow"><i /> THE ULTIMATE GAME STORE</span>
        <h1>YOUR NEXT<br /><em>ADVENTURE</em><br />STARTS HERE.</h1>
        <p>Discover worlds worth getting lost in. Shop games for Mobile, PC and PlayStation.</p>
        <div className="hero-actions"><Link to="/products" className="btn btn-primary">Explore games <span>↗</span></Link><Link to="/products?category=PC" className="btn btn-ghost">Browse PC games</Link>
        </div>
        <div className="hero-stats"><div><strong>21</strong><span>CURATED TITLES</span></div><div><strong>03</strong><span>PLATFORMS</span></div><div><strong>₹0</strong><span>DELIVERY CHARGE</span>
        </div></div></div>
      <div className="hero-art">
        <div className="hero-orbit orbit-one" />
        <div className="hero-orbit orbit-two" />
        <div className="hero-glow" />
        <div className="hero-game hero-game-back">NIGHT<br />CITY</div>
        <div className="hero-game hero-game-front"><span>FEATURED RELEASE</span><b>CYBER<br />PUNK<br /><i>2077</i></b><small>WELCOME TO NIGHT CITY</small></div>
        <div className="floating-chip">✦ &nbsp; LEVEL UP</div></div>
    </section>
    <section className="container category-section"><div className="section-heading"><div><span className="eyebrow">CHOOSE YOUR PLATFORM</span><h2>Find your <em>game.</em></h2></div><Link to="/products" className="text-link">View all games ↗</Link></div>
    <div className="category-grid">
      <Link to="/products?category=Mobile" className="category-tile mobile-tile"><span className="category-icon">▣</span><span><small>01 / ON THE GO</small><strong>Mobile</strong><i>Explore mobile games ↗</i></span></Link>
      <Link to="/products?category=PC" className="category-tile pc-tile"><span className="category-icon">⌘</span><span><small>02 / PC GAMING</small><strong>PC</strong><i>Explore PC games ↗</i></span></Link>
      <Link to="/products?category=PS" className="category-tile ps-tile"><span className="category-icon">△</span><span><small>03 / CONSOLE</small><strong>PlayStation</strong><i>Explore PlayStation ↗</i></span></Link>
    </div></section>
    <section className="container featured-section"><div className="section-heading"><div><span className="eyebrow">HAND-PICKED FOR YOU</span>
    <h2>Trending <em>now.</em></h2>
    </div><Link to="/products" className="text-link">Explore catalogue ↗</Link></div>
    <div className="product-grid">{featured.map(product => <ProductCard key={product.id} product={product} />)}</div></section>
    <section className="promo-band container"><div><span className="eyebrow">MORE PLAY. LESS PAY.</span>
    <h2>ZERO DELIVERY.<br /><em>ALL THE ACTION.</em></h2>
    <p>Every eligible physical order ships with free delivery.</p><Link to="/products" className="btn btn-primary">Shop the collection ↗</Link></div><div className="promo-mark">GV<span>+</span></div></section>
  </main>;
}
