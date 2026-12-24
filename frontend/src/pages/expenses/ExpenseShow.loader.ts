import { redirect, type LoaderFunctionArgs } from 'react-router';
import type { Expense } from '../../types/Expense';
import { graphqlRequest, GraphQLRequestError } from '../../lib/graphql';
import { getToken } from '../../lib/token';

const EXPENSE_QUERY = /* GraphQL */ `
  query Expense($id: Int!) {
    expense(id: $id) {
      id
      description
      amount
      date
      payer {
        id
        name
        email
        bankAccount
      }
      participants {
        id
        name
        email
      }
      category {
        id
        name
        color
      }
    }
  }
`;

export async function expenseShowLoader({
  params,
}: LoaderFunctionArgs): Promise<Expense | Response> {
  if (!getToken()) {
    return redirect('/login');
  }

  try {
    const data = await graphqlRequest<{ expense: Expense | null }>(EXPENSE_QUERY, {
      id: Number(params.id),
    });

    if (!data.expense) {
      throw new Response('Expense not found', { status: 404 });
    }

    return data.expense;
  } catch (error) {
    if (error instanceof GraphQLRequestError && (error.code === 'UNAUTHENTICATED' || error.statusCode === 401)) {
      return redirect('/login');
    }
    throw error;
  }
}