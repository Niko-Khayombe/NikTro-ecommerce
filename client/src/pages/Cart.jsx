import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus, Trash2, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

const fmt = (n) => `KSh ${n.toLocaleString('en-KE')}`;

export default function Cart() {
  const { items, addItem, decItem, removeItem, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center text-muted">
        <p className="text-lg font-semibold mb-1 text-text">Your cart is empty.</p>
        <Link to="/shop" className="text-teal text-sm font-medium">Browse products →</Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="glass-card p-6 rounded-[2rem] shadow-[0_24px_60px_-42px_rgba(0,0,0,0.9)]">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-bold text-3xl">Your cart</h1>
            <p className="text-sm text-muted mt-1">Review your selections before checkout.</p>
          </div>
          <span className="text-sm text-teal font-semibold">{items.length} items</span>
        </div>
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.product} className="flex flex-col gap-4 rounded-3xl bg-base/70 p-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                {item.image ? (
                  <img src={encodeURI(item.image)} alt={item.name} className="w-20 h-20 rounded-3xl object-cover" />
                ) : (
                  <div className="w-20 h-20 rounded-3xl bg-panel/80 flex items-center justify-center text-2xl">📦</div>
                )}
                <div>
                  <p className="font-semibold text-text">{item.name}</p>
                  <p className="text-xs text-muted">{fmt(item.price)}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 sm:ml-auto">
                <button onClick={() => decItem(item.product)} className="h-9 w-9 rounded-2xl bg-panel text-muted transition hover:bg-panel/80"><Minus size={14} /></button>
                <span className="min-w-[30px] text-center text-sm">{item.qty}</span>
                <button onClick={() => addItem({ _id: item.product, name: item.name, price: item.price, images: [item.image] })} className="h-9 w-9 rounded-2xl bg-panel text-muted transition hover:bg-panel/80"><Plus size={14} /></button>
                <button onClick={() => removeItem(item.product)} className="ml-3 text-danger transition hover:text-danger/80"><Trash2 size={16} /></button>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 rounded-[1.75rem] bg-base/80 p-5">
          <div className="flex items-center justify-between text-sm text-muted mb-4">
            <span>Subtotal</span>
            <span>{fmt(subtotal)}</span>
          </div>
          <Link to="/checkout" className="inline-flex w-full items-center justify-center rounded-full bg-accent text-black font-semibold px-6 py-3 shadow-lg shadow-accent/20 hover:bg-accent/90 transition">
            Checkout <ChevronRight size={16} className="ml-2" />
          </Link>
        </div>
      </div>
    </div>
  );
}
