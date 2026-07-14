import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { createOrder } from '../services/api';
import { useCart } from '../context/CartContext';

const fmt = (n) => `KSh ${n.toLocaleString('en-KE')}`;

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [coupon, setCoupon] = useState('');
  const [error, setError] = useState('');
  const [placedOrder, setPlacedOrder] = useState(null);
  const navigate = useNavigate();

  const delivery = subtotal >= 5000 ? 0 : 300;
  const discount = coupon.trim().toUpperCase() === 'SAVE10' ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount + delivery;

  const placeOrder = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { data } = await createOrder({
        items: items.map((i) => ({ product: i.product, qty: i.qty })),
        shippingAddress: { address, phone },
        paymentMethod: 'mpesa',
        couponCode: coupon || undefined,
      });
      clearCart();
      setPlacedOrder(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not place order. Are you logged in?');
    }
  };

  if (placedOrder) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center">
        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-accent/15 text-accent shadow-lg shadow-accent/10">
          <CheckCircle2 size={44} />
        </div>
        <p className="font-bold text-2xl text-text">Payment request sent</p>
        <p className="text-sm text-muted mt-3">Check {phone} for the M-Pesa STK push. Order <span className="text-accent">{placedOrder._id}</span> is now in your order history.</p>
        <button onClick={() => navigate('/orders')} className="mt-6 inline-flex items-center justify-center rounded-full bg-accent text-black font-semibold px-6 py-3 text-sm shadow-lg shadow-accent/20 hover:bg-accent/90 transition">View orders</button>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto px-4 py-8">
      <div className="glass-card rounded-[2rem] p-6 shadow-[0_24px_60px_-42px_rgba(0,0,0,0.9)]">
        <h1 className="font-bold text-3xl mb-4">Checkout</h1>
        <p className="text-sm text-muted mb-6">Complete your order with delivery details and M-Pesa payment.</p>
        <form onSubmit={placeOrder} className="space-y-4">
          <div>
            <label className="text-xs text-muted uppercase">Delivery address</label>
            <input required value={address} onChange={(e) => setAddress(e.target.value)} placeholder="e.g. Kilimani, Nairobi" className="w-full mt-2 bg-base/80 border border-border rounded-2xl px-4 py-3 text-sm text-text outline-none focus:border-teal focus:ring-2 focus:ring-teal/20" />
          </div>
          <div>
            <label className="text-xs text-muted uppercase">M-Pesa phone number</label>
            <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="07XX XXX XXX" className="w-full mt-2 bg-base/80 border border-border rounded-2xl px-4 py-3 text-sm text-text outline-none focus:border-teal focus:ring-2 focus:ring-teal/20" />
          </div>
          <div>
            <label className="text-xs text-muted uppercase">Coupon code</label>
            <input value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="Try SAVE10" className="w-full mt-2 bg-base/80 border border-border rounded-2xl px-4 py-3 text-sm text-text outline-none focus:border-teal focus:ring-2 focus:ring-teal/20" />
          </div>
          <div className="rounded-[1.75rem] bg-panel/80 p-5 space-y-3">
            <div className="flex justify-between text-sm text-muted"><span>Subtotal</span><span>{fmt(subtotal)}</span></div>
            {discount > 0 && <div className="flex justify-between text-sm text-accent"><span>Discount</span><span>-{fmt(discount)}</span></div>}
            <div className="flex justify-between text-sm text-muted"><span>Delivery</span><span>{delivery === 0 ? 'Free' : fmt(delivery)}</span></div>
            <div className="flex justify-between font-semibold text-text"><span>Total</span><span>{fmt(total)}</span></div>
          </div>
          {error && <p className="text-xs text-danger">{error}</p>}
          <button type="submit" className="w-full rounded-full bg-accent text-black font-semibold py-3 text-sm shadow-lg shadow-accent/20 hover:bg-accent/90 transition">Pay {fmt(total)} with M-Pesa</button>
        </form>
      </div>
    </div>
  );
}
