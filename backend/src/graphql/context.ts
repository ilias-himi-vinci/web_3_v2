import { AuthService } from '../../services/auth.service.ts';
import type { UserJWT } from '../../types/auth.ts';

export interface GraphQLContext {
  user: UserJWT | null;
}

export function createContext({ request }: { request: Request }): GraphQLContext {
  const authHeader = request.headers.get('authorization');

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return { user: null };
  }

  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) {
    return { user: null };
  }

  try {
    const user = AuthService.verifyToken(token);
    return { user };
  } catch {
    // Token expiré ou falsifié → on traite la requête comme non connectée
    return { user: null };
  }
}