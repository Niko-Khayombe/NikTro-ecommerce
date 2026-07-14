import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Star, Heart } from 'lucide-react';

const fmt = (n) => `KSh ${n.toLocaleString('en-KE')}`;

export default function ProductCard({ product, onAdd, onWish, wished }) {
  return (
    <div className="group bg-panel rounded-[1.5rem] overflow-hidden shadow-[0_18px_45px_-25px_rgba(0,0,0,0.8)] transition duration-300 hover:-translate-y-1">
      <div className="relative overflow-hidden">
        <Link to={`/product/${product._id}`}>
          <div className="w-full aspect-[4/3] bg-panel/90 flex items-center justify-center overflow-hidden">
            {product.images?.[0] ? (
              <img src={encodeURI(product.images[0])} alt={product.name} className="w-full h-full object-cover transition duration-500 group-hover:scale-105" />
            ) : (
              <span className="text-4xl">📦</span>
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          </div>
        </Link>
        {product.badge && (
          <span className={`absolute top-3 left-3 text-[10px] font-semibold tracking-[0.16em] uppercase px-3 py-1 rounded-full shadow-sm ${product.badge === 'Low Stock' ? 'bg-danger/95 text-white' : 'bg-accent text-black'}`}>
            {product.badge}
          </span>
        )}
        {onWish && (
          <button onClick={() => onWish(product._id)} className="absolute top-3 right-3 bg-base/50 backdrop-blur rounded-full p-2 transition hover:bg-base/70">
            <Heart size={14} className={wished ? 'fill-danger text-danger' : 'text-text'} />
          </button>
        )}
      </div>
      <div className="p-4 flex flex-col gap-2 min-h-[180px]">
        <span className="text-[10px] tracking-[0.2em] text-teal uppercase">{product.category}</span>
        <Link to={`/product/${product._id}`}><h3 className="font-semibold text-sm leading-snug text-text hover:text-amber transition">{product.name}</h3></Link>
        <div className="flex items-center gap-2 text-xs text-muted">
          <Star size={12} className="fill-amber text-amber" />
          <span>{product.rating || 0}</span>
          <span className="before:content-['•'] before:px-1">{product.numReviews || 0} reviews</span>
        </div>
        <div className="mt-auto pt-3 flex items-end justify-between gap-3">
          <div>
            <div className="font-semibold text-base text-text">{fmt(product.price)}</div>
            {product.oldPrice && <div className="text-[11px] text-muted line-through">{fmt(product.oldPrice)}</div>}
          </div>
          {onAdd && (
            <button onClick={() => onAdd(product)} disabled={product.stock === 0} className="glass-button bg-accent text-black rounded-2xl p-2 disabled:opacity-30 disabled:cursor-not-allowed">
              <Plus size={14} strokeWidth={2.5} />
            </button>
          )}
        </div>
        {product.stock === 0 && <span className="text-[11px] text-danger">Out of stock</span>}
      </div>
    </div>
  );
}
