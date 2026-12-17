import fs from 'node:fs';
import path from 'node:path';
import type { Expense } from '../types/Expense.ts';

const DATA_PATH = path.resolve('data/expenses.json');
const INIT_PATH = path.resolve('data/expenses.init.json');

const getAllExpenses = (): Expense[] => {
  const rawData = fs.readFileSync(DATA_PATH, 'utf-8');
  return JSON.parse(rawData) as Expense[];
};

const addExpense = (expense: Expense): Expense => {
  const expenses = getAllExpenses();
  expenses.push(expense);
  fs.writeFileSync(DATA_PATH, JSON.stringify(expenses, null, 2), 'utf-8');
  return expense;
};

const resetExpenses = (): Expense[] => {
  const initData = fs.readFileSync(INIT_PATH, 'utf-8');
  fs.writeFileSync(DATA_PATH, initData, 'utf-8');
  return JSON.parse(initData) as Expense[];
};

export { getAllExpenses, addExpense, resetExpenses };