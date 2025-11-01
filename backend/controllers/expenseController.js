const { validationResult } = require('express-validator');
const Expense = require('../models/Expense');

exports.getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({ user: req.user.id }).sort({ date: -1 });
    res.json(expenses);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.createExpense = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const expense = new Expense({ ...req.body, user: req.user.id });
    await expense.save();
    res.json(expense);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.updateExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);
    if (!expense) return res.status(404).json({ msg: 'Expense not found' });
    if (expense.user.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });
    Object.assign(expense, req.body);
    await expense.save();
    res.json(expense);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);
    if (!expense) return res.status(404).json({ msg: 'Expense not found' });
    if (expense.user.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });
    await expense.remove();
    res.json({ msg: 'Expense removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.getStats = async (req, res) => {
  try {
    // Example stats: total this month and category breakdown
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);

    const totalThisMonthAgg = await Expense.aggregate([
      { $match: { user: req.user._id || req.user.id, date: { $gte: startOfMonth, $lte: now } } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    const categoryAgg = await Expense.aggregate([
      { $match: { user: req.user._id || req.user.id, date: { $gte: startOfMonth, $lte: now } } },
      { $group: { _id: '$category', total: { $sum: '$amount' } } }
    ]);

    const totalPrevMonthAgg = await Expense.aggregate([
      { $match: { user: req.user._id || req.user.id, date: { $gte: lastMonth, $lt: startOfMonth } } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    res.json({
      totalThisMonth: totalThisMonthAgg[0]?.total || 0,
      totalPrevMonth: totalPrevMonthAgg[0]?.total || 0,
      byCategory: categoryAgg
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};
