const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// GET /api/products
router.get('/', async (req, res) => {
  try {
    const prods = await Product.find().lean();
    res.json(prods);
  } catch (e) {
    res.status(500).json({ error: 'DB error' });
  }
});

// POST to seed products (dev helper)
router.post('/seed', async (req, res) => {
  try {
    const seed = [
      { name: 'Vibe Tee', price: 399 },
      { name: 'Vibe Hoodie', price: 1299 },
      { name: 'Vibe Cap', price: 249 },
      { name: 'Vibe Mug', price: 199 },
      { name: 'Vibe Tote Bag', price: 349 },
      { name: 'Vibe Stickers Pack', price: 99 }
    ];
    await Product.deleteMany({});
    const docs = await Product.insertMany(seed);
    res.json({ seeded: docs.length });
  } catch (e) {
    res.status(500).json({ error: 'seed failed' });
  }
});

module.exports = router;
