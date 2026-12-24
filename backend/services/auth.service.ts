import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../types/auth.ts';
import type { LoginInput, RegisterInput, UserJWT } from '../types/auth.ts';
import type { User } from '../types/Expense.ts';
import { db } from '../src/prisma/db.ts';
import { AuthenticationError, ConflictError } from '../src/errors/app.error.ts';

const SALT_ROUNDS = 10;

export class AuthService {
  static async register(input: RegisterInput): Promise<User> {
    const existingUser = await db.orm.public.User.where({ email: input.email }).first();
    if (existingUser) {
      throw new ConflictError('User with this email already exists');
    }

    const passwordHash = await bcrypt.hash(input.password, SALT_ROUNDS);

    const userDbo = await db.orm.public.User.create({
      name: input.name,
      email: input.email,
      passwordHash,
    });

    return {
        id: userDbo.id,
        name: userDbo.name,
        email: userDbo.email,
        bankAccount: userDbo.bankAccount,
    };
  }

  static async login(input: LoginInput): Promise<User> {
    // 1. Chercher l'utilisateur par email
    const userDbo = await db.orm.public.User.where({ email: input.email }).first();
    if (!userDbo) {
      throw new AuthenticationError('Invalid email or password');
    }

    // 2. Comparer le mot de passe en clair avec le hash stocké
    const isValid = await bcrypt.compare(input.password, userDbo.passwordHash);
    if (!isValid) {
      // EXACTEMENT le même message que si l'email n'existait pas
      throw new AuthenticationError('Invalid email or password');
    }

    return {
        id: userDbo.id,
        name: userDbo.name,
        email: userDbo.email,
        bankAccount: userDbo.bankAccount,
    };
  }

  static verifyToken(token: string): UserJWT {
    try {
      return jwt.verify(token, JWT_SECRET) as UserJWT;
    } catch {
      throw new Error('Invalid or expired token');
    }
  }
}