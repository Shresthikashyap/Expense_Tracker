import express from 'express';
const router = express.Router();
import expenseController from '../controllers/expense.js';
import authMiddleware from '../middleware/auth.js';

router.post('/', authMiddleware, expenseController.CreateExpense);
router.get('/', authMiddleware, expenseController.GetAllExpenses);
router.get('/:id', authMiddleware, expenseController.GetExpense);
router.put('/:id', authMiddleware, expenseController.UpdateExpense);
router.delete('/:id', authMiddleware, expenseController.DeleteExpense);
router.get('/summary/monthly', authMiddleware, expenseController.GetMonthlySummary);

export default router;