import React, { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import { fetchWishlist, toggleWishlist } from '../services/api';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Wishlist() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();
  const { user } = useAuth();

  const load = () => fetchWishlist().then(({ data }) => setItems(data)).finally(() => setLoading(false));

  useEffect(() => {
    if (user) load();
    else setLoading(false);
  }, [user]);

  const handleRemove = async (id) => {
    await toggleWishlist(id);
    load();
  };

  if (!user) return <p className="text-center py-20 text-muted">Log in to view your wishlist.</p>;
  if (loading) return <p className="text-center py-20 text-muted">Loading...</p>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="glass-card rounded-[2rem] p-6 mb-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-danger/10 text-danger"><Heart size={20} /></div>
            <div>
              <h1 className="font-bold text-3xl">Your wishlist</h1>
              <p className="text-sm text-muted">Saved products you want to revisit later.</p>
            </div>
          </div>
          <span className="inline-flex items-center rounded-full bg-base px-4 py-2 text-sm text-muted">{items.length} saved</span>
        </div>
      </div>
      {items.length === 0 ? (
        <div className="glass-card rounded-[2rem] p-8 text-center text-muted">
          <p className="font-semibold text-text mb-2">Nothing saved yet.</p>
          <p className="text-sm">Tap the heart on any product to add it to your wishlist.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {items.map((p) => <ProductCard key={p._id} product={p} onAdd={addItem} onWish={handleRemove} wished />)}
        </div>
      )}
    </div>
  );
}
