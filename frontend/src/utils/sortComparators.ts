import type { Expense } from '../types/Expense';

export type SortComparator = (a: Expense, b: Expense) => number;

const sortByDateDesc: SortComparator = (a, b) => b.date.localeCompare(a.date);
const sortByDateAsc: SortComparator = (a, b) => a.date.localeCompare(b.date);
const sortByAmountDesc: SortComparator = (a, b) => b.amount - a.amount;
const sortByAmountAsc: SortComparator = (a, b) => a.amount - b.amount;

export { sortByDateDesc, sortByDateAsc, sortByAmountDesc, sortByAmountAsc };