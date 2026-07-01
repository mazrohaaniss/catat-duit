const axios = require('axios');

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:5000/api/expenses';

/**
 * Sends parsed expense to backend.
 * @param {{amount: number, description: string, rawText: string}} expenseData 
 * @returns {Promise<any>}
 */
const sendExpenseToBackend = async (expenseData) => {
  try {
    const response = await axios.post(BACKEND_URL, {
      ...expenseData,
      source: 'whatsapp'
    });
    return response.data;
  } catch (error) {
    console.error('Error sending expense to backend:', error.response?.data || error.message);
    throw error;
  }
};

module.exports = {
  sendExpenseToBackend
};
