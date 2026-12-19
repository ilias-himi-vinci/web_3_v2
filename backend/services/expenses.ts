import fs from 'node:fs';
import path from 'node:path';
import { db } from '../src/prisma/db.ts';
import type { Expense } from '../types/Expense.ts';

const INIT_PATH = path.resolve('data/expenses.init.json');

const getAllExpenses = async (): Promise<Expense[]> => {
  const expenses = await db.orm.public.Expense.all();
  return expenses as unknown as Expense[];
};

const addExpense = async (expense: Omit<Expense, 'id'>): Promise<Expense> => {
  const created = await db.orm.public.Expense.create({
    description: expense.description,
    payer: expense.payer,
    amount: expense.amount,
  });
  return created as unknown as Expense;
};

const resetExpenses = async (): Promise<Expense[]> => {
  // 1. Vider la table Expense
  const existingExpenses = await db.orm.public.Expense.all();
  for (const exp of existingExpenses) {
    await db.orm.public.Expense.where({ id: exp.id }).deleteFirst();
  }

  // 2. Relire les données d'exemple depuis expenses.init.json
  const initData = fs.readFileSync(INIT_PATH, 'utf-8');
  const initialExpenses = JSON.parse(initData) as Expense[];

  // 3. Les réinsérer une par une dans PostgreSQL
  const inserted: Expense[] = [];
  for (const exp of initialExpenses) {
    const created = await addExpense({
      description: exp.description,
      payer: exp.payer,
      amount: exp.amount,
      date: exp.date,
    });
    inserted.push(created);
  }

  return inserted;
};

export { getAllExpenses, addExpense, resetExpenses };