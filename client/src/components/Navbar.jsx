import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, Heart, Package, User, LogOut, Zap, LayoutDashboard, Moon, Sun } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar({ theme, onToggleTheme }) {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const submitSearch = (e) => {
    e.preventDefault();
    navigate(`/shop?search=${encodeURIComponent(query)}`);
  };

  return (
    <header className="sticky top-0 z-30 bg-base/90 backdrop-blur-xl shadow-[0_12px_40px_-20px_rgba(0,0,0,0.65)]">
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center gap-3">
        <Link to="/" className="flex items-center gap-2 font-semibold text-2xl tracking-tight shrink-0">
          <div className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-br from-teal to-amber text-black shadow-sm">N</div>
          <span>Nik<span className="text-teal">Tro</span></span>
        </Link>
        <form onSubmit={submitSearch} className="order-3 flex-1 min-w-[240px] max-w-xl relative ml-2 hidden md:block">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, brands, models..."
            className="w-full bg-panel/80 border border-border rounded-full pl-12 pr-4 py-3 text-sm text-text outline-none focus:border-teal focus:ring-2 focus:ring-teal/20"
          />
        </form>
        <nav className="flex flex-wrap items-center gap-2 ml-auto text-sm">
          <Link to="/shop" className="px-4 py-2 rounded-full bg-panel/90 text-muted hover:bg-panel transition">Shop</Link>
          <Link to="/wishlist" className="px-4 py-2 rounded-full bg-panel/90 text-muted hover:bg-panel transition flex items-center gap-1"><Heart size={14} />Wishlist</Link>
          <Link to="/orders" className="px-4 py-2 rounded-full bg-panel/90 text-muted hover:bg-panel transition flex items-center gap-1"><Package size={14} />Orders</Link>
          {user?.role === 'admin' && (
            <Link to="/admin" className="px-4 py-2 rounded-full bg-panel/90 text-muted hover:bg-panel transition flex items-center gap-1"><LayoutDashboard size={14} />Admin</Link>
          )}
          <button onClick={onToggleTheme} aria-label="Toggle theme" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-panel/90 text-text transition hover:bg-panel">
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <Link to="/cart" className="relative flex items-center gap-2 bg-accent text-black rounded-full px-4 py-2 font-medium shadow-sm shadow-accent/20 hover:shadow-md transition">
            <ShoppingCart size={16} />
            Cart
            {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-danger text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">{count}</span>
            )}
          </Link>
          {user ? (
            <button onClick={logout} className="px-4 py-2 rounded-full bg-panel/90 text-muted hover:bg-panel transition flex items-center gap-2"><LogOut size={14} />Log out</button>
          ) : (
            <Link to="/login" className="px-4 py-2 rounded-full bg-accent text-black font-medium shadow-sm shadow-accent/20 hover:bg-accent/90 transition flex items-center gap-2"><User size={14} />Account</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
