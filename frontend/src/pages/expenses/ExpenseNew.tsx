import { useNavigate } from 'react-router';
import { ExpenseAdd } from '../../components/ExpenseAdd';
import { useAuth } from '../../contexts/AuthContext';
import { graphqlRequest } from '../../lib/graphql';
import type { NewExpense } from '../../types/Expense';

const CREATE_EXPENSE = /* GraphQL */ `
  mutation CreateExpense($input: CreateExpenseInput!) {
    createExpense(input: $input) {
      id
    }
  }
`;

function ExpenseNew() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const createExpense = async (expense: Omit<NewExpense, 'payerId'>) => {
    await graphqlRequest(CREATE_EXPENSE, {
      input: { ...expense, payerId: user!.id },
    });
    navigate('/expenses');
  };

  return (
    <div>
      <h1>Ajouter une dépense</h1>
      <ExpenseAdd addExpense={createExpense} />
    </div>
  );
}

export default ExpenseNew;