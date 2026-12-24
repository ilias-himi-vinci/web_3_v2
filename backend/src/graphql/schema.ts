import { createSchema } from 'graphql-yoga';
import { getAllUsers } from '../../services/users.service.ts';
import { getAllCategories } from '../../services/categories.service.ts';
import { getAllExpenses, getExpenseById, addExpense, getExpensesOfUser } from '../../services/expenses.ts';
import type { GraphQLContext } from './context.ts';
import { db } from '../prisma/db.ts';
import { GraphQLError } from 'graphql';
import { requireAuth } from './authHelpers.ts';

export const schema = createSchema<GraphQLContext>({  typeDefs: /* GraphQL */ `
    type User {
      id: Int!
      name: String!
      email: String!
      bankAccount: String
      expenses(filter: ExpenseFilter): [Expense!]!
    }

    type Category {
      id: Int!
      name: String!
      color: String!
    }

    type Expense {
      id: Int!
      description: String!
      amount: Float!
      date: String!
      payer: User!
      participants: [User!]!
      category: Category
    }

    input ExpenseFilter {
      amount: Float
      payerId: Int
      categoryId: Int
    }

    type Query {
      me: User
      expenses(filter: ExpenseFilter): [Expense!]!
      expense(id: Int!): Expense
      users: [User!]!
      categories: [Category!]!
    }

    input CreateExpenseInput {
      description: String!
      amount: Float!
      date: String!
      payerId: Int!
      participantIds: [Int!]
      categoryId: Int
    }

    type Mutation {
      createExpense(input: CreateExpenseInput!): Expense!
    }
  `,
  resolvers: {
    User: {
    expenses: (user, args, context) => {
      const current = requireAuth(context);
      if (user.id !== current.userId) {
        throw new GraphQLError("You don't have permission to view these expenses", {
          extensions: { code: 'FORBIDDEN' },
        });
      }
      return getExpensesOfUser(user.id, args.filter ?? {});
    },
  },
    Expense: {
      date: (expense: { date: string | Date }) =>
        expense.date instanceof Date ? expense.date.toISOString() : expense.date,
    },
    Query: {
      me: async (_parent, _args, context) => {
        if (!context.user) return null;
        const userDbo = await db.orm.public.User.where({ id: context.user.userId }).first();
        if (!userDbo) return null;
        return {
          id: userDbo.id,
          name: userDbo.name,
          email: userDbo.email,
          bankAccount: userDbo.bankAccount,
        };
      },
      expenses: (_parent, args, context) => {
        requireAuth(context);
        return getAllExpenses(args.filter ?? {});
      },
      expense: async (_parent, args, context) => {
        const user = requireAuth(context);
        const expense = await getExpenseById(args.id);
        if (!expense) {
          throw new GraphQLError('Expense not found', {
            extensions: { code: 'NOT_FOUND' },
          });
        }
        const isInvolved =
          expense.payer?.id === user.userId ||
          (expense.participants ?? []).some((p: { id: number }) => p.id === user.userId);
        if (!isInvolved) {
          throw new GraphQLError("You don't have permission to view this expense", {
            extensions: { code: 'FORBIDDEN' },
          });
        }
        return expense;
      },
      users: (_parent, _args, context) => {
        requireAuth(context);
        return getAllUsers();
      },
      categories: (_parent, _args, context) => {
        requireAuth(context);
        return getAllCategories();
      },
    },
    Mutation: {
      createExpense: (_parent, args, context) => {
        const user = requireAuth(context);
        if (user.userId !== args.input.payerId) {
          throw new GraphQLError('You can only create expenses that you paid for', {
            extensions: { code: 'FORBIDDEN' },
          });
        }
        return addExpense(args.input);
      },
    },
  },
});