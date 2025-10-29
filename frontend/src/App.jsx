import React, { useEffect, useState } from 'react';
import Products from './components/Products';
import Cart from './components/Cart';
import CheckoutModal from './components/CheckoutModal';
import * as api from './api';

export default function App(){
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [showCheckout, setShowCheckout] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => { load(); }, []);

  async function load(){
    try {
      const [prods, c] = await Promise.all([api.fetchProducts(), api.fetchCart()]);
      setProducts(prods);
      setCart(c);
    } catch (e) {
      setError(e.error || JSON.stringify(e));
    }
  }

  async function handleAdd(productId) {
    try {
      const updated = await api.addToCart(productId, 1);
      setCart(updated);
    } catch (e) { setError(e.error || JSON.stringify(e)); }
  }

  async function handleRemove(id) {
    try {
      const updated = await api.removeFromCart(id);
      setCart(updated);
    } catch (e) { setError(e.error || JSON.stringify(e)); }
  }

  async function handleUpdateQty(id, qty) {
    if (qty < 1) qty = 1;
    try {
      const updated = await api.updateCartQty(id, qty);
      setCart(updated);
    } catch (e) { setError(e.error || JSON.stringify(e)); }
  }

  async function handleCheckout(name, email) {
    try {
      const res = await api.checkout(name, email);
      setReceipt(res.receipt || res);
      setShowCheckout(false);
      const newCart = await api.fetchCart();
      setCart(newCart);
    } catch (e) {
      setError(e.error || JSON.stringify(e));
    }
  }

  return (
    <div className="container">
      <header>
        <h1>Vibe Commerce — Mock Cart (MongoDB)</h1>
        <button onClick={() => setShowCheckout(true)} disabled={cart.items.length === 0}>Checkout</button>
      </header>

      {error && <div className="error">{error}</div>}

      <main>
        <Products products={products} onAdd={handleAdd} />
        <Cart cart={cart} onRemove={handleRemove} onUpdateQty={handleUpdateQty} />
      </main>

      {showCheckout && <CheckoutModal onClose={() => setShowCheckout(false)} onCheckout={handleCheckout} />}

      {receipt && (
        <div className="receipt">
          <h3>Receipt</h3>
          <div>ID: {receipt._id || receipt.id}</div>
          <div>Total: ₹{receipt.total}</div>
          <div>Time: {new Date(receipt.timestamp || receipt.date || Date.now()).toLocaleString()}</div>
        </div>
      )}
    </div>
  );
}
