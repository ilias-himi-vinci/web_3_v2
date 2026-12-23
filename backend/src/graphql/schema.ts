import { createSchema } from 'graphql-yoga';
import { getAllUsers } from '../../services/users.service.ts';
import { getAllCategories } from '../../services/categories.service.ts';
import { getAllExpenses, getExpenseById, addExpense } from '../../services/expenses.ts';

export const schema = createSchema({
  typeDefs: /* GraphQL */ `
    type User {
      id: Int!
      name: String!
      email: String!
      bankAccount: String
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
    Expense: {
      date: (expense: { date: string | Date }) =>
        expense.date instanceof Date ? expense.date.toISOString() : expense.date,
    },
    Query: {
      expenses: (_parent, args) => getAllExpenses(args.filter ?? {}),
      expense: (_parent, args) => getExpenseById(args.id),
      users: () => getAllUsers(),
      categories: () => getAllCategories(),
    },
    Mutation: {
      createExpense: (_parent, args) => {
        return addExpense(args.input);
      },
    },
  },
});