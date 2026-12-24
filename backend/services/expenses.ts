import fs from 'node:fs';
import path from 'node:path';
import { db } from '../src/prisma/db.ts';
import type { Expense, ExpenseFilter } from '../types/Expense.ts';

const INIT_PATH = path.resolve('data/expenses.init.json');

interface CreateExpenseInput {
  description: string;
  amount: number;
  date?: string;
  payerId: number;
  categoryId?: number | null;
  participantIds?: number[];
}

const getAllExpenses = async (filter?: ExpenseFilter): Promise<Expense[]> => {
  let query = db.orm.public.Expense
    .include('payer')
    .include('participants')
    .include('category');

  if (filter?.amount !== undefined) {
    const minAmount = filter.amount;
    query = query.where((t) => t.amount.gte(minAmount));
  }

  if (filter?.payerId !== undefined) {
    const payerId = filter.payerId;
    query = query.where((t) => t.payerId.eq(payerId));
  }

  if (filter?.categoryId !== undefined) {
    const categoryId = filter.categoryId;
    query = query.where((t) => t.categoryId.eq(categoryId));
  }

  const expenses = await query.all();
  return expenses as unknown as Expense[];
};

const addExpense = async (expense: CreateExpenseInput): Promise<Expense> => {
  const created = await db.orm.public.Expense.create({
    description: expense.description,
    amount: expense.amount,
    payerId: expense.payerId,
    ...(expense.date ? { date: expense.date } : {}),
    ...(expense.categoryId ? { categoryId: expense.categoryId } : {}),
  });

  // Si des participants sont fournis, on remplit la table de jointure Participations
  if (expense.participantIds && expense.participantIds.length > 0) {
    for (const userId of expense.participantIds) {
      await db.orm.public.Participations.create({
        expenseId: created.id,
        userId,
      });
    }
  }

  const fullExpense = await db.orm.public.Expense.where({ id: created.id })
    .include('payer')
    .include('participants')
    .include('category')
    .first();

  return (fullExpense ?? created) as unknown as Expense;
};

const resetExpenses = async (): Promise<Expense[]> => {
  // 1. Vider la table Expense (Participations se vide automatiquement via onDelete: Cascade)
  const existingExpenses = await db.orm.public.Expense.all();
  for (const exp of existingExpenses) {
    await db.orm.public.Expense.where({ id: exp.id }).deleteFirst();
  }

  // 2. Relire les données d'exemple depuis expenses.init.json
  const initData = fs.readFileSync(INIT_PATH, 'utf-8');
  const initialExpenses = JSON.parse(initData) as CreateExpenseInput[];

  // 3. Les réinsérer une par une dans PostgreSQL
  const inserted: Expense[] = [];
  for (const exp of initialExpenses) {
    const created = await addExpense({
      description: exp.description,
      payerId: exp.payerId,
      amount: exp.amount,
      date: exp.date,
      participantIds: exp.participantIds,
    });
    inserted.push(created);
  }

  return inserted;
};

const getExpenseById = async (id: number): Promise<Expense | undefined> => {
  const expense = await db.orm.public.Expense
    .where({ id })
    .include('payer')
    .include('participants')
    .include('category')
    .first();

  return expense ? (expense as unknown as Expense) : undefined;44
};

 async function getExpensesOfUser(userId: number, filter: ExpenseFilter = {}) {
  const all = await getAllExpenses(filter);
  return all.filter(
    (expense) =>
      expense.payerId === userId ||
      (expense.participants ?? []).some((p: { id: number }) => p.id === userId)
  );
}

export { getAllExpenses, getExpenseById, addExpense, resetExpenses, getExpensesOfUser };
