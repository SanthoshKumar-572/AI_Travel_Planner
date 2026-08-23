const mongoose = require('mongoose');

const expenseSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    trip: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Trip',
      required: true
    },
    category: {
      type: String,
      enum: ['Hotel', 'Food', 'Transport', 'Activities', 'Shopping', 'Other'],
      required: true,
      default: 'Other'
    },
    amount: {
      type: Number,
      required: [true, 'Please provide the expense amount']
    },
    description: {
      type: String,
      required: [true, 'Please provide a short description']
    },
    date: {
      type: String,
      required: true,
      default: () => new Date().toISOString().split('T')[0]
    }
  },
  {
    timestamps: true
  }
);

const Expense = mongoose.model('Expense', expenseSchema);
module.exports = Expense;
