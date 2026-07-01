const mongoose = require('mongoose');

const ExpenseSchema = new mongoose.Schema({
  amount: {
    type: Number,
    required: [true, 'Jumlah pengeluaran harus diisi'],
  },
  description: {
    type: String,
    required: [true, 'Keterangan pengeluaran harus diisi'],
    trim: true,
  },
  category: {
    type: String,
    default: 'Kebutuhan Pokok',
    trim: true,
  },
  source: {
    type: String,
    enum: ['whatsapp', 'web'],
    default: 'web',
  },
  rawText: {
    type: String,
    trim: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Expense', ExpenseSchema);
