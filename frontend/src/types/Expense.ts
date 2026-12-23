export interface User {
  id: number;
  name: string;
  email: string;
  bankAccount?: string | null;
}

export interface Category {
  id: number;
  name: string;
  color: string;
}

export interface Expense {
  id: number;
  date: string;
  description: string;
  amount: number;
  payerId: number;
  payer?: User;
  categoryId?: number | null;
  category?: Category | null;
  participants?: User[];
}

export type NewExpense = Omit<Expense, 'id'>;


export interface ExpenseListItem {
  id: number;
  date: string;
  description: string;
  amount: number;
  payer: {
    id: number;
    name: string;
  };
  category?: {
    id: number;
    name: string;
    color: string;
  } | null;
}