const express = require('express');
const router = express.Router();
const {
  getExpenses,
  createExpense,
  deleteExpense,
  getStats,
  handleWhatsAppBotMessage,
} = require('../controllers/expenseController');

router.route('/')
  .get(getExpenses)
  .post(createExpense);

router.route('/stats')
  .get(getStats);

router.route('/whatsapp-bot')
  .post(handleWhatsAppBotMessage);

router.route('/:id')
  .delete(deleteExpense);

module.exports = router;
