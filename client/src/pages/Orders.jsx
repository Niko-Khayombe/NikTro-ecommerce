import React, { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { fetchMyOrders } from '../services/api';

const STAGES = ['Processing', 'Confirmed', 'Shipped', 'Out for Delivery', 'Delivered'];
const fmt = (n) => `KSh ${n.toLocaleString('en-KE')}`;

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyOrders().then(({ data }) => setOrders(data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-center py-20 text-muted">Loading orders...</p>;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="font-bold text-2xl mb-5">Order history</h1>
      {orders.length === 0 ? (
        <p className="text-sm text-muted">No orders yet. Your placed orders will appear here with live status.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => {
            const stageIdx = STAGES.indexOf(o.status);
            return (
              <div key={o._id} className="bg-panel rounded-lg p-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <p className="text-sm">{o._id}</p>
                    <p className="text-xs text-muted">{new Date(o.createdAt).toLocaleString('en-KE')}</p>
                  </div>
                  <p className="font-medium">{fmt(o.totalPrice)}</p>
                </div>
                <div className="mt-4 flex items-center">
                  {STAGES.map((stage, i) => (
                    <React.Fragment key={stage}>
                      <div className="flex flex-col items-center gap-1">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center ${i <= stageIdx ? 'bg-accent text-black' : 'bg-base/80 text-muted'}`}>
                          {i <= stageIdx ? <CheckCircle2 size={14} /> : <span className="text-[10px]">{i + 1}</span>}
                        </div>
                        <span className="text-[9px] text-muted text-center w-14">{stage}</span>
                      </div>
                      {i < STAGES.length - 1 && <div className={`flex-1 h-0.5 mb-4 ${i < stageIdx ? 'bg-accent' : 'bg-base/80'}`} />}
                    </React.Fragment>
                  ))}
                </div>
                <div className="mt-4 space-y-1">
                  {o.items.map((it) => (
                    <div key={it.product} className="flex justify-between text-xs text-muted">
                      <span>{it.name} × {it.qty}</span><span>{fmt(it.price * it.qty)}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
