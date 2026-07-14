import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { fetchProductById, addReview, toggleWishlist } from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const fmt = (n) => `KSh ${n.toLocaleString('en-KE')}`;

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [error, setError] = useState('');
  const { addItem } = useCart();
  const { user } = useAuth();

  const load = () => {
    fetchProductById(id).then(({ data }) => {
      setProduct(data.product);
      setRelated(data.related);
    });
  };

  useEffect(() => { load(); }, [id]);

  const submitReview = async (e) => {
    e.preventDefault();
    setError('');
    if (!user) return setError('Log in to leave a review.');
    try {
      await addReview(id, reviewForm);
      setReviewForm({ rating: 5, comment: '' });
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not submit review.');
    }
  };

  const handleWish = async () => {
    if (!user) return alert('Log in to save items to your wishlist.');
    await toggleWishlist(id);
  };

  if (!product) return <p className="text-center py-20 text-muted">Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="grid sm:grid-cols-2 gap-8">
        <div className="bg-panel rounded-lg aspect-square flex items-center justify-center overflow-hidden">
          {product.images?.[0] ? <img src={encodeURI(product.images[0])} alt={product.name} className="w-full h-full object-cover rounded-lg" /> : <span className="text-6xl">📦</span>}
        </div>
        <div>
          <span className="text-xs text-muted uppercase">{product.category}</span>
          <div className="flex items-start justify-between gap-2 mt-1">
            <h1 className="font-bold text-2xl">{product.name}</h1>
            <button onClick={handleWish}><Heart size={22} className="text-muted hover:text-danger" /></button>
          </div>
          <div className="flex items-center gap-1 text-sm text-muted mt-2">
            <Star size={14} className="fill-accent text-accent" /> {product.rating || 0} ({product.numReviews || 0} reviews)
          </div>
          <p className="text-sm text-muted mt-4 leading-relaxed">{product.description}</p>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {product.specs?.map((s, i) => <span key={i} className="text-[11px] bg-base/80 text-muted px-2 py-1 rounded">{s}</span>)}
          </div>
          <div className="flex items-end justify-between mt-6 pt-4">
            <div>
              <div className="font-medium text-xl">{fmt(product.price)}</div>
              {product.oldPrice && <div className="text-xs text-muted line-through">{fmt(product.oldPrice)}</div>}
              <div className="text-[11px] text-muted mt-1">{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</div>
            </div>
            <button onClick={() => addItem(product)} disabled={product.stock === 0} className="bg-accent disabled:opacity-30 text-black font-medium rounded-md px-4 py-2 text-sm flex items-center gap-2">
              <ShoppingCart size={15} /> Add to cart
            </button>
          </div>
        </div>
      </div>

      <div className="mt-10 pt-6">
        <h2 className="font-bold text-lg mb-3">Reviews</h2>
        <div className="space-y-3">
          {product.reviews?.length === 0 && <p className="text-sm text-muted">No reviews yet. Be the first to share your experience.</p>}
          {product.reviews?.map((r) => (
            <div key={r._id} className="bg-panel rounded-md p-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{r.name}</span>
                <span className="text-xs text-amber">{'★'.repeat(r.rating)}</span>
              </div>
              <p className="text-sm text-muted mt-1">{r.comment}</p>
            </div>
          ))}
        </div>
        <form onSubmit={submitReview} className="mt-4 flex gap-2 items-start">
          <select value={reviewForm.rating} onChange={(e) => setReviewForm((f) => ({ ...f, rating: Number(e.target.value) }))} className="bg-panel rounded-md text-sm px-2 py-2">
            {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} ★</option>)}
          </select>
          <input
            value={reviewForm.comment}
            onChange={(e) => setReviewForm((f) => ({ ...f, comment: e.target.value }))}
            placeholder="Share your thoughts..."
            className="flex-1 bg-panel rounded-md px-3 py-2 text-sm"
          />
          <button type="submit" className="bg-accent text-black rounded-md px-3 py-2 text-sm font-medium">Post</button>
        </form>
        {error && <p className="text-xs text-danger mt-2">{error}</p>}
      </div>

      {related.length > 0 && (
        <div className="mt-10 pt-6">
          <h2 className="font-bold text-lg mb-3">Related products</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {related.map((r) => (
              <Link key={r._id} to={`/product/${r._id}`} className="bg-panel rounded-md p-3 hover:bg-panel/90">
                <p className="text-sm truncate">{r.name}</p>
                <p className="text-xs text-muted">{fmt(r.price)}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
