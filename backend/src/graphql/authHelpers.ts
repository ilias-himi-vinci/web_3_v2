import { AuthenticationError } from '../errors/app.error.ts';
import type { UserJWT } from '../../types/auth.ts';
import type { GraphQLContext } from './context.ts';

export function requireAuth(context: GraphQLContext): UserJWT {
  if (!context.user) {
    throw new AuthenticationError('You must be logged in to perform this action');
  }
  return context.user;
}