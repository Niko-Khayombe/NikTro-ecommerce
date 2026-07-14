import React from 'react';

const CATEGORIES = ['All', 'Phones', 'Laptops', 'Audio', 'Wearables', 'TVs', 'Cameras'];

export default function CategoryBar({ active, onChange }) {
  return (
    <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar">
      {CATEGORIES.map((c) => (
        <button
          key={c}
          onClick={() => onChange(c)}
          className={`px-5 py-2 rounded-full text-sm whitespace-nowrap transition ${
            active === c ? 'bg-gradient-to-r from-teal to-accent text-black shadow-lg shadow-accent/10 font-semibold' : 'bg-panel text-muted hover:bg-panel/80'
          }`}
        >
          {c}
        </button>
      ))}
    </div>
  );
}
