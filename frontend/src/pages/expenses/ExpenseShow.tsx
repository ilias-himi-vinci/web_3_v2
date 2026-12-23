import { Link, useLoaderData } from 'react-router';
import type { Expense } from '../../types/Expense';

function ExpenseShow() {
  const expense = useLoaderData() as Expense;

  return (
    <div>
      <Link to="/expenses">← Retour à la liste</Link>
      <h1>{expense.description}</h1>
      <p><strong>Montant :</strong> ${expense.amount}</p>
      <p><strong>Date :</strong> {expense.date}</p>
      <p>
        <strong>Payeur :</strong> {expense.payer?.name}
        {expense.payer?.email && ` (${expense.payer.email})`}
      </p>
      {expense.category && (
        <p>
          <strong>Catégorie :</strong>{' '}
          <span
            style={{
              backgroundColor: expense.category.color,
              color: '#fff',
              padding: '2px 8px',
              borderRadius: '12px',
            }}
          >
            {expense.category.name}
          </span>
        </p>
      )}
    </div>
  );
}

export default ExpenseShow;