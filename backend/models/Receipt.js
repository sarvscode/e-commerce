const mongoose = require('mongoose');

const ReceiptSchema = new mongoose.Schema({
  items: { type: Array, default: [] },
  total: { type: Number, required: true },
  name: String,
  email: String,
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Receipt', ReceiptSchema);
