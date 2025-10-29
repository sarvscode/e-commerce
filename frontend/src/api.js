const API = async (path, opts = {}) => {
  const base = import.meta.env.VITE_API_BASE || 'http://localhost:4000';
  const res = await fetch(base + path, {
    headers: { 'Content-Type': 'application/json' },
    ...opts
  });
  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch(e) { data = text; }
  if (!res.ok) throw data || { error: 'Request failed' };
  return data;
};

export const fetchProducts = () => API('/api/products');
export const fetchCart = () => API('/api/cart');
export const addToCart = (productId, qty=1) => API('/api/cart', { method: 'POST', body: JSON.stringify({ productId, qty }) });
export const removeFromCart = (id) => API(`/api/cart/${id}`, { method: 'DELETE' });
export const updateCartQty = (id, qty) => API(`/api/cart/${id}`, { method: 'PATCH', body: JSON.stringify({ qty }) });
export const checkout = (name, email) => API('/api/cart/checkout', { method: 'POST', body: JSON.stringify({ name, email }) });
