import React, { useEffect, useState } from 'react';
import { ClipboardList, Package, Users as UsersIcon, PlusCircle, Trash2, LayoutDashboard } from 'lucide-react';
import {
  fetchProducts, createProduct, updateProduct, deleteProduct,
  fetchAllOrders, updateOrderStatus, fetchUsers, deleteUser,
} from '../services/api';

const STAGES = ['Processing', 'Confirmed', 'Shipped', 'Out for Delivery', 'Delivered'];
const fmt = (n) => `KSh ${n.toLocaleString('en-KE')}`;

export default function Admin() {
  const [tab, setTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: '', category: 'Phones', price: '', stock: '', description: '' });

  const loadProducts = () => fetchProducts({ limit: 100 }).then(({ data }) => setProducts(data.products));
  const loadOrders = () => fetchAllOrders().then(({ data }) => setOrders(data));
  const loadUsers = () => fetchUsers().then(({ data }) => setUsers(data));

  useEffect(() => {
    loadProducts(); loadOrders(); loadUsers();
  }, []);

  const submitProduct = async (e) => {
    e.preventDefault();
    if (!form.name || !form.price) return;
    await createProduct({ ...form, price: Number(form.price), stock: Number(form.stock) || 0, specs: [], images: [] });
    setForm({ name: '', category: 'Phones', price: '', stock: '', description: '' });
    loadProducts();
  };

  const patchProduct = async (id, patch) => {
    await updateProduct(id, patch);
    loadProducts();
  };

  const removeProduct = async (id) => {
    await deleteProduct(id);
    loadProducts();
  };

  const advanceOrder = async (order) => {
    const idx = STAGES.indexOf(order.status);
    if (idx >= STAGES.length - 1) return;
    await updateOrderStatus(order._id, STAGES[idx + 1]);
    loadOrders();
  };

  const removeUser = async (id) => {
    await deleteUser(id);
    loadUsers();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="font-bold text-2xl mb-5 flex items-center gap-2"><LayoutDashboard size={20} className="text-amber" /> Admin dashboard</h1>
      <div className="flex gap-2 mb-6">
        {[['products', 'Products', ClipboardList], ['orders', 'Orders', Package], ['users', 'Users', UsersIcon]].map(([key, label, Icon]) => (
          <button key={key} onClick={() => setTab(key)} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm ${tab === key ? 'bg-accent text-black font-medium shadow-accent/10' : 'bg-panel text-muted'}`}>
            <Icon size={13} />{label}
          </button>
        ))}
      </div>

      {tab === 'products' && (
        <div className="grid lg:grid-cols-3 gap-6">
          <form onSubmit={submitProduct} className="bg-panel rounded-lg p-4 space-y-3 h-fit">
            <h3 className="font-bold text-sm flex items-center gap-1.5"><PlusCircle size={14} /> Add product</h3>
            <input placeholder="Name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="w-full bg-base border border-border rounded-md px-3 py-2 text-sm" />
            <select value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))} className="w-full bg-base border border-border rounded-md px-3 py-2 text-sm">
              {['Phones', 'Laptops', 'Audio', 'Wearables', 'TVs', 'Cameras'].map((c) => <option key={c}>{c}</option>)}
            </select>
            <input placeholder="Price (KSh)" type="number" value={form.price} onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))} className="w-full bg-base border border-border rounded-md px-3 py-2 text-sm" />
            <input placeholder="Stock" type="number" value={form.stock} onChange={(e) => setForm((f) => ({ ...f, stock: e.target.value }))} className="w-full bg-base border border-border rounded-md px-3 py-2 text-sm" />
            <textarea placeholder="Description" value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} rows={2} className="w-full bg-base border border-border rounded-md px-3 py-2 text-sm resize-none" />
            <button type="submit" className="w-full bg-accent text-black font-medium rounded-md py-2 text-sm shadow-accent/20 hover:bg-accent/90">Add product</button>
          </form>
          <div className="lg:col-span-2 space-y-2">
            {products.map((p) => (
              <div key={p._id} className="bg-panel rounded-lg p-3 flex items-center gap-3">
                <div className="flex-1 min-w-0"><p className="text-sm font-medium truncate">{p.name}</p><p className="text-xs text-muted">{p.category}</p></div>
                <input type="number" defaultValue={p.price} onBlur={(e) => patchProduct(p._id, { price: Number(e.target.value) })} className="w-24 bg-base border border-border rounded-md px-2 py-1 text-xs" />
                <input type="number" defaultValue={p.stock} onBlur={(e) => patchProduct(p._id, { stock: Number(e.target.value) })} className="w-16 bg-base border border-border rounded-md px-2 py-1 text-xs" title="Stock" />
                <button onClick={() => removeProduct(p._id)} className="text-danger"><Trash2 size={15} /></button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'orders' && (
        <div className="space-y-2">
          {orders.length === 0 && <p className="text-sm text-muted">No orders placed yet.</p>}
          {orders.map((o) => (
            <div key={o._id} className="bg-panel rounded-lg p-3 flex items-center justify-between flex-wrap gap-2">
              <div><p className="text-sm">{o._id}</p><p className="text-xs text-muted">{o.user?.email} · {new Date(o.createdAt).toLocaleDateString('en-KE')}</p></div>
              <span className="text-xs bg-panel/80 px-2 py-1 rounded">{o.status}</span>
              <span className="text-sm">{fmt(o.totalPrice)}</span>
              {o.status !== 'Delivered' && <button onClick={() => advanceOrder(o)} className="text-xs bg-panel/80 hover:bg-panel/70 rounded-md px-3 py-1.5">Advance status</button>}
            </div>
          ))}
        </div>
      )}

      {tab === 'users' && (
        <div className="space-y-2">
          {users.length === 0 && <p className="text-sm text-muted">No registered users yet.</p>}
          {users.map((u) => (
            <div key={u._id} className="bg-panel rounded-lg p-3 flex items-center justify-between">
              <div><p className="text-sm font-medium">{u.name} {u.role === 'admin' && <span className="text-[10px] text-amber ml-1">ADMIN</span>}</p><p className="text-xs text-muted">{u.email}</p></div>
              {u.role !== 'admin' && <button onClick={() => removeUser(u._id)} className="text-danger"><Trash2 size={15} /></button>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
