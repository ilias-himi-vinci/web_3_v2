import { Router } from 'express';
import { getAllExpenses, addExpense, resetExpenses } from '../services/expenses.ts';
import type { Expense } from '../types/Expense.ts';

const router = Router();

router.get('/expenses', async (_req, res) => {
  try {
    const expenses = await getAllExpenses();
    res.json(expenses);
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    res.status(500).json({ error: 'Erreur lors de la lecture des dépenses' });
  }
});

router.post('/expenses', async (req, res) => {
  try {
    const newExpense = req.body as Expense;
    const createdExpense = await addExpense(newExpense);
    res.status(201).json(createdExpense);
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    res.status(500).json({ error: "Erreur lors de l'ajout de la dépense" });
  }
});

router.post('/expenses/reset', async (_req, res) => {
  try {
    const resetData = await resetExpenses();
    res.json({
      message: 'Expenses reset to initial state',
      expenses: resetData,
    });
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    res.status(500).json({ error: 'Erreur lors de la réinitialisation des dépenses' });
  }
});

export default router;