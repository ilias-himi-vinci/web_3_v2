import { Router } from 'express';
import { getAllExpenses, addExpense, resetExpenses, getExpenseById } from '../services/expenses.ts';
import type { Expense } from '../types/Expense.ts';

const router = Router();

import { expenseFilterSchema } from '../types/Expense.ts';

router.get('/expenses', async (req, res) => {
  try {
    const parsed = expenseFilterSchema.safeParse(req.query);
    if (!parsed.success) {
      return res.status(400).json({ error: 'Paramètres de filtre invalides' });
    }

    const expenses = await getAllExpenses(parsed.data);

    const lightExpenses = expenses.map((expense) => ({
      id: expense.id,
      description: expense.description,
      amount: expense.amount,
      date: expense.date,
      payer: {
        id: expense.payer.id,
        name: expense.payer.name,
      },
      category: expense.category
        ? {
            id: expense.category.id,
            name: expense.category.name,
            color: expense.category.color,
          }
        : null,
    }));

    res.json(lightExpenses);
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