import { Router } from 'express';
import { getAllExpenses, addExpense, resetExpenses } from '../services/expenses.ts';
import type { Expense } from '../types/Expense.ts';

const router = Router();

router.get('/expenses', (_req, res) => {
  try {
    const expenses = getAllExpenses();
    res.json(expenses);
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    res.status(500).json({ error: 'Erreur lors de la lecture des dépenses' });
  }
});

router.post('/expenses', (req, res) => {
  try {
    const newExpense = req.body as Expense;
    const createdExpense = addExpense(newExpense);
    res.status(201).json(createdExpense);
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    res.status(500).json({ error: "Erreur lors de l'ajout de la dépense" });
  }
});

router.post('/expenses/reset', (_req, res) => {
  try {
    const resetData = resetExpenses();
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