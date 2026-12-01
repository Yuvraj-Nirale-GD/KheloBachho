import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import products from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Products() {
  const [params, setParams] = useSearchParams();
  const [category, setCategory] = useState(params.get('category') || 'All');
  useEffect(() => { setCategory(params.get('category') || 'All'); }, [params]);
  const [genre, setGenre] = useState('All');
  const [format, setFormat] = useState('All');
  const [maxPrice, setMaxPrice] = useState(3500);
  const [sort, setSort] = useState('featured');
  const [search, setSearch] = useState('');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const genres = ['All', ...new Set(products.map(p => p.genre))];
  const filtered = useMemo(() => {
    let list = products.filter(p => (category === 'All' || p.category === category) && (genre === 'All' || p.genre === genre) && (format === 'All' || p.format === format) && p.price <= maxPrice && p.title.toLowerCase().includes(search.toLowerCase()));
    if (sort === 'low') list = [...list].sort((a,b) => a.price-b.price);
    if (sort === 'high') list = [...list].sort((a,b) => b.price-a.price);
    if (sort === 'name') list = [...list].sort((a,b) => a.title.localeCompare(b.title));
    return list;
  }, [category, genre, format, maxPrice, sort, search]);
  const chooseCategory = value => { setCategory(value); setParams(value === 'All' ? {} : { category: value }); };
  const reset = () => { setCategory('All'); setGenre('All'); setFormat('All'); setMaxPrice(3500); setSort('featured'); setSearch(''); setParams({}); };
  return <main className="container page-shell"><div className="page-title-row"><div><span className="eyebrow">THE GAME LIBRARY</span><h1>Explore <em>games.</em></h1><p>Find your next favourite across every platform.</p></div><div className="catalog-count"><strong>{filtered.length.toString().padStart(2,'0')}</strong><span>GAMES FOUND</span></div></div>
    <div className="catalog-toolbar"><label className="search-box"><span>⌕</span><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search games..." aria-label="Search games"/><kbd>LIVE</kbd></label><button className="filter-toggle" onClick={()=>setFiltersOpen(!filtersOpen)}>☷ Filters</button><label className="sort-select">Sort by <select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: Low to High</option><option value="high">Price: High to Low</option><option value="name">Name: A–Z</option></select></label></div>
    <div className="catalog-layout"><aside className={`filters ${filtersOpen ? 'filters-open' : ''}`}><div className="filter-head"><strong>FILTERS</strong><button onClick={reset}>Reset all</button></div><div className="filter-group"><h3>Platform</h3>{['All','Mobile','PC','PS'].map(item=><label className="check-row" key={item}><input type="radio" name="category" checked={category===item} onChange={()=>chooseCategory(item)}/><span>{item==='PS'?'PlayStation':item==='All'?'All platforms':item}</span><small>{item==='All'?products.length:products.filter(p=>p.category===item).length}</small></label>)}</div><div className="filter-group"><h3>Game genre</h3><select className="filter-select" value={genre} onChange={e=>setGenre(e.target.value)}>{genres.map(g=><option key={g}>{g}</option>)}</select></div><div className="filter-group"><h3>Product type</h3>{['All','physical','digital'].map(item=><label className="check-row" key={item}><input type="radio" name="format" checked={format===item} onChange={()=>setFormat(item)}/><span>{item==='All'?'All types':item[0].toUpperCase()+item.slice(1)}</span></label>)}</div><div className="filter-group"><div className="range-label"><h3>Maximum price</h3><strong>₹{maxPrice.toLocaleString('en-IN')}</strong></div><input className="price-range" type="range" min="200" max="3500" step="100" value={maxPrice} onChange={e=>setMaxPrice(Number(e.target.value))}/><div className="range-label muted"><span>₹200</span><span>₹3,500</span></div></div><div className="filter-note">All prices are sample INR store prices. Digital products require a non-COD payment method and cannot be checked out in this demo.</div></aside>
      <section className="catalog-results"><div className="results-heading"><span>Showing <b>{filtered.length}</b> of {products.length} games</span><span>FREE DELIVERY ON PHYSICAL ORDERS</span></div>{filtered.length ? <div className="product-grid">{filtered.map(product=><ProductCard key={product.id} product={product}/>)}</div> : <div className="empty-results"><span>⌕</span><h2>No games found</h2><p>Try changing your search or filters.</p><button className="btn btn-primary" onClick={reset}>Clear filters</button></div>}</section></div>
  </main>;
}
