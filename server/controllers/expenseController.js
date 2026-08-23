const Expense = require('../models/Expense');
const Trip = require('../models/Trip');

// @route   POST /api/expenses
// @desc    Add a new expense log to a trip
// @access  Private
const addExpense = async (req, res, next) => {
  try {
    const { tripId, category, amount, description, date } = req.body;

    if (!tripId || !amount || !description) {
      return res.status(400).json({ message: 'Please provide trip, amount, and description.' });
    }

    const trip = await Trip.findOne({ _id: tripId, user: req.user._id });
    if (!trip) {
      return res.status(404).json({ message: 'Trip not found.' });
    }

    const expense = await Expense.create({
      user: req.user._id,
      trip: tripId,
      category: category || 'Other',
      amount: Number(amount),
      description,
      date: date || new Date().toISOString().split('T')[0]
    });

    res.status(201).json({
      success: true,
      expense
    });
  } catch (error) {
    next(error);
  }
};

// @route   GET /api/expenses/:tripId
// @desc    Get expenses for a specific trip
// @access  Private
const getExpensesByTrip = async (req, res, next) => {
  try {
    const expenses = await Expense.find({
      trip: req.params.tripId,
      user: req.user._id
    }).sort({ createdAt: -1 });

    const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);

    res.status(200).json({
      success: true,
      count: expenses.length,
      totalSpent,
      expenses
    });
  } catch (error) {
    next(error);
  }
};

// @route   DELETE /api/expenses/:id
// @desc    Delete an expense entry
// @access  Private
const deleteExpense = async (req, res, next) => {
  try {
    const expense = await Expense.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!expense) {
      return res.status(404).json({ message: 'Expense entry not found.' });
    }

    res.status(200).json({
      success: true,
      message: 'Expense entry removed.'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addExpense,
  getExpensesByTrip,
  deleteExpense
};
