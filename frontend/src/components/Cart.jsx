import React from 'react';

export default function Cart({ cart, onRemove, onUpdateQty }) {
  if (!cart) return null;
  return (
    <div className="cart">
      <h2>Your Cart</h2>
      {cart.items.length === 0 && <p>Cart is empty</p>}
      <ul>
        {cart.items.map(it => (
          <li key={it.id} className="cart-item">
            <div>
              <strong>{it.name}</strong>
              <div>₹{it.price} × {it.qty} = ₹{it.price * it.qty}</div>
            </div>
            <div className="cart-controls">
              <input type="number" min="1" value={it.qty} onChange={e => onUpdateQty(it.id, parseInt(e.target.value || '1'))} />
              <button onClick={() => onRemove(it.id)}>Remove</button>
            </div>
          </li>
        ))}
      </ul>
      <div className="cart-total">Total: ₹{cart.total}</div>
    </div>
  );
}
