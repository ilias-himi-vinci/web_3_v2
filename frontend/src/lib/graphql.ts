import { clearToken, getToken } from './token';

const GRAPHQL_URL =
  (import.meta.env.VITE_API_URL || 'http://localhost:3000') + '/graphql';

export class GraphQLRequestError extends Error {
  public code?: string;
  public statusCode?: number;

  constructor(message: string, code?: string, statusCode?: number) {
    super(message);
    this.code = code;
    this.statusCode = statusCode;
  }
}

export async function graphqlRequest<T>(
  query: string,
  variables?: Record<string, unknown>
): Promise<T> {
  const token = getToken();

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(GRAPHQL_URL, {
    method: 'POST',
    headers,
    body: JSON.stringify({ query, variables }),
  });

  const body = await response.json();

  if (body.errors?.length) {
    const firstError = body.errors[0];
    const code = firstError.extensions?.code;
    const statusCode = firstError.extensions?.statusCode;

    if (code === 'UNAUTHENTICATED' || statusCode === 401) {
      clearToken();
      localStorage.removeItem('auth_user');
    }

    throw new GraphQLRequestError(firstError.message, code, statusCode);
  }

  return body.data as T;
}