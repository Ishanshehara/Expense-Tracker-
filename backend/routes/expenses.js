const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const auth = require('../middleware/auth');
const expenseController = require('../controllers/expenseController');

router.get('/', auth, expenseController.getExpenses);
router.post('/', [
  auth,
  body('title', 'Title is required').notEmpty(),
  body('amount', 'Amount is required').isNumeric(),
  body('category', 'Category is required').notEmpty(),
  body('date', 'Valid date is required').isISO8601()
], expenseController.createExpense);
router.put('/:id', auth, expenseController.updateExpense);
router.delete('/:id', auth, expenseController.deleteExpense);
router.get('/stats', auth, expenseController.getStats);

module.exports = router;
