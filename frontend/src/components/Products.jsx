import React from 'react';

export default function Products({ products, onAdd }) {
  return (
    <div className="products-grid">
      {products.map(p => (
        <div key={p._id || p.id} className="card">
          <div className="card-body">
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>
            <button onClick={() => onAdd(p._id || p.id)}>Add to cart</button>
          </div>
        </div>
      ))}
    </div>
  );
}
