import { useLoaderData } from 'react-router';
import type { ExpenseListItem } from '../../types/Expense';
import ExpenseItem from '../../components/ExpenseItem';
import { SearchForm } from '../../components/SearchForm';

function ExpenseList() {
  const expenses = useLoaderData() as ExpenseListItem[];

  return (
    <div>
      <h1>Liste des dépenses</h1>

      <div style={{ marginBottom: '16px' }}>
        <SearchForm />
      </div>

      {expenses.map((expense) => (
        <ExpenseItem key={expense.id} expense={expense} />
      ))}
    </div>
  );
}

export default ExpenseList;