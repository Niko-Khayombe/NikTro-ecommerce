import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter } from 'lucide-react';
import { fetchProducts, toggleWishlist as apiToggleWishlist } from '../services/api';
import ProductCard from '../components/ProductCard';
import CategoryBar from '../components/CategoryBar';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [cat, setCat] = useState('All');
  const [sort, setSort] = useState('featured');
  const [loading, setLoading] = useState(true);
  const search = params.get('search') || '';
  const { addItem } = useCart();
  const { user } = useAuth();

  useEffect(() => {
    setLoading(true);
    fetchProducts({ search, category: cat, sort })
      .then(({ data }) => setProducts(data.products))
      .finally(() => setLoading(false));
  }, [search, cat, sort]);

  const handleWish = async (id) => {
    if (!user) return alert('Log in to save items to your wishlist.');
    await apiToggleWishlist(id);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 pt-6 pb-20">
      <CategoryBar active={cat} onChange={setCat} />
      <div className="glass-card flex flex-col gap-4 p-4 sm:p-5 mb-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-teal mb-1">{products.length} products{search && ` for "${search}"`}</p>
          <h2 className="text-lg font-semibold text-text">Browse the latest electronics</h2>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="inline-flex items-center gap-2 text-muted">
            <Filter size={16} />
            <span className="text-sm">Sort by</span>
          </div>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="bg-base/80 rounded-full text-sm px-3 py-2 outline-none text-text focus:border-teal focus:ring-2 focus:ring-teal/20">
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>
      {loading ? (
        <p className="text-center py-20 text-muted">Loading products...</p>
      ) : products.length === 0 ? (
        <div className="text-center py-20 text-muted">
          <p className="font-bold text-lg mb-1">Nothing matches that search.</p>
          <p className="text-sm">Try a different keyword or browse all categories.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {products.map((p) => <ProductCard key={p._id} product={p} onAdd={addItem} onWish={handleWish} />)}
        </div>
      )}
    </div>
  );
}
