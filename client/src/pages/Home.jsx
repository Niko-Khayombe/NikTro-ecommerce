import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { fetchProducts, toggleWishlist as apiToggleWishlist } from '../services/api';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const [deals, setDeals] = useState([]);
  const [featured, setFeatured] = useState([]);
  const { addItem } = useCart();
  const { user } = useAuth();

  useEffect(() => {
    fetchProducts({ limit: 50 }).then(({ data }) => {
      setDeals(data.products.filter((p) => p.oldPrice).slice(0, 4));
      setFeatured(data.products.filter((p) => p.badge === 'Best Seller').slice(0, 4));
    });
  }, []);

  const handleWish = async (id) => {
    if (!user) return alert('Log in to save items to your wishlist.');
    await apiToggleWishlist(id);
  };

  return (
    <div className="max-w-6xl mx-auto px-4">
      <section className="pt-10 pb-8">
        <div className="rounded-[2rem] bg-panel/80 shadow-[0_28px_70px_-45px_rgba(0,0,0,0.8)] p-10 md:p-14 overflow-hidden">
          <div className="absolute -left-10 top-12 h-44 w-44 rounded-full bg-accent/10 blur-3xl" />
          <div className="absolute -right-10 bottom-0 h-52 w-52 rounded-full bg-accent/10 blur-3xl" />
          <p className="relative text-accent text-xs tracking-[0.3em] uppercase mb-4">Nairobi's electronics marketplace</p>
          <h1 className="relative font-bold text-4xl sm:text-5xl lg:text-6xl leading-tight max-w-3xl">Genuine electronics, priced honestly, delivered fast.</h1>
          <p className="relative text-muted text-sm md:text-base mt-4 max-w-2xl">Verified sellers · M-Pesa checkout · 7-day returns on all devices · Easy delivery across Nairobi.</p>
          <div className="relative mt-8 flex flex-col sm:flex-row sm:items-center gap-3">
            <Link to="/shop" className="inline-flex items-center justify-center rounded-full bg-accent text-black font-semibold px-6 py-3 shadow-lg shadow-accent/20 hover:bg-accent/90 transition">
              Browse products <ChevronRight size={18} className="ml-2" />
            </Link>
            <div className="text-sm text-muted">Top brands, honest prices, and fast checkout.</div>
          </div>
        </div>
      </section>

      {deals.length > 0 && (
        <section className="pb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-xl">Latest deals</h2>
            <Link to="/shop" className="text-xs text-teal flex items-center gap-1">See all <ChevronRight size={12} /></Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
            {deals.map((p) => <ProductCard key={p._id} product={p} onAdd={addItem} onWish={handleWish} />)}
          </div>
        </section>
      )}

      {featured.length > 0 && (
        <section className="pb-16">
          <h2 className="font-bold text-xl mb-4">Featured products</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
            {featured.map((p) => <ProductCard key={p._id} product={p} onAdd={addItem} onWish={handleWish} />)}
          </div>
        </section>
      )}
    </div>
  );
}
