const express = require('express');
const router = express.Router();
const CartItem = require('../models/CartItem');
const Product = require('../models/Product');
const Receipt = require('../models/Receipt');

// helper to compute cart with product populated
async function getCartWithTotal() {
  const items = await CartItem.find().populate('product').lean();
  let total = 0;
  const formatted = items.map(it => {
    const p = it.product || {};
    const lineTotal = (p.price || 0) * (it.qty || 0);
    total += lineTotal;
    return { id: it._id, productId: p._id, name: p.name, price: p.price, qty: it.qty };
  });
  return { items: formatted, total };
}

// GET /api/cart
router.get('/', async (req, res) => {
  try {
    const data = await getCartWithTotal();
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: 'DB error' });
  }
});

// POST /api/cart { productId, qty }
router.post('/', async (req, res) => {
  try {
    const { productId, qty } = req.body;
    if (!productId || !qty) return res.status(400).json({ error: 'productId and qty required' });

    let existing = await CartItem.findOne({ product: productId });
    if (existing) {
      existing.qty = existing.qty + qty;
      await existing.save();
    } else {
      existing = await CartItem.create({ product: productId, qty });
    }
    const data = await getCartWithTotal();
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: 'DB error' });
  }
});

// DELETE /api/cart/:id
router.delete('/:id', async (req, res) => {
  try {
    await CartItem.findByIdAndDelete(req.params.id);
    const data = await getCartWithTotal();
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: 'DB error' });
  }
});

// PATCH /api/cart/:id { qty }
router.patch('/:id', async (req, res) => {
  try {
    const { qty } = req.body;
    if (qty == null) return res.status(400).json({ error: 'qty required' });
    const it = await CartItem.findById(req.params.id);
    if (!it) return res.status(404).json({ error: 'not found' });
    it.qty = qty;
    await it.save();
    const data = await getCartWithTotal();
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: 'DB error' });
  }
});

// POST /api/cart/checkout { name, email }
router.post('/checkout', async (req, res) => {
  try {
    const { name, email } = req.body;
    const items = await CartItem.find().populate('product').lean();
    if (!items || items.length === 0) return res.status(400).json({ error: 'Cart is empty' });

    let total = 0;
    const formatted = items.map(it => {
      const p = it.product || {};
      const line = { productId: p._id, name: p.name, price: p.price, qty: it.qty };
      total += (p.price || 0) * it.qty;
      return line;
    });

    const receipt = await Receipt.create({ items: formatted, total, name, email });
    // clear cart
    await CartItem.deleteMany({});
    res.json({ receipt });
  } catch (e) {
    res.status(500).json({ error: 'checkout failed' });
  }
});

module.exports = router;
