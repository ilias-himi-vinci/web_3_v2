import { redirect, type LoaderFunctionArgs } from 'react-router';
import type { ExpenseListItem } from '../../types/Expense';
import { graphqlRequest, GraphQLRequestError } from '../../lib/graphql';
import { getToken } from '../../lib/token';

const EXPENSES_QUERY = /* GraphQL */ `
  query Expenses($filter: ExpenseFilter) {
    expenses(filter: $filter) {
      id
      description
      amount
      date
      payer {
        id
        name
      }
      category {
        id
        name
        color
      }
    }
  }
`;

export async function expenseListLoader({
  request,
}: LoaderFunctionArgs): Promise<ExpenseListItem[] | Response> {
  if (!getToken()) {
    return redirect('/login');
  }

  const params = new URL(request.url).searchParams;
  const filter = {
    amount: params.get('amount') ? Number(params.get('amount')) : undefined,
    payerId: params.get('payerId') ? Number(params.get('payerId')) : undefined,
    categoryId: params.get('categoryId') ? Number(params.get('categoryId')) : undefined,
  };

  try {
    const data = await graphqlRequest<{ expenses: ExpenseListItem[] }>(EXPENSES_QUERY, { filter });
    return data.expenses;
  } catch (error) {
    if (error instanceof GraphQLRequestError && (error.code === 'UNAUTHENTICATED' || error.statusCode === 401)) {
      return redirect('/login');
    }
    throw error;
  }
}