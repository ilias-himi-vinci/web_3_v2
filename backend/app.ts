import express from 'express';
import logger from 'morgan';
import cors from 'cors';
import expensesRouter from './routes/expenses.ts';
import usersRouter from './routes/users.router.ts';
import categoriesRouter from './routes/categories.router.ts';
import { createYoga } from 'graphql-yoga';
import { schema } from './src/graphql/schema.ts';
import authRouter from './routes/auth.router.ts';
import { createContext } from './src/graphql/context.ts';
import { requireAuth } from './routes/middleware/requireAuth.ts';
import { maskError } from './src/graphql/errorFormatter.ts';
import helmet from 'helmet';



const app = express();
app.use(
  cors({
    origin: ['http://localhost:5173', /\.onrender\.com$/],
  })
);
app.use(logger('dev'));
app.use(express.json());
app.use(helmet({ contentSecurityPolicy: false }));

app.get('/ping', (req, res) => {
  res.sendStatus(204);
});

app.use('/api/auth', authRouter);
app.use('/api', requireAuth, expensesRouter);
app.use('/api', requireAuth, usersRouter);
app.use('/api', requireAuth, categoriesRouter);

const yoga = createYoga({
  schema,
  context: createContext,
  graphqlEndpoint: '/graphql',
  cors: false,
  maskedErrors: {
    maskError,
    isDev: process.env.NODE_ENV !== 'production',
  },
});

app.use(
  yoga.graphqlEndpoint,
  helmet.contentSecurityPolicy({
    directives: {
      'style-src': ["'self'", 'unpkg.com', "'unsafe-inline'"],
      'script-src': ["'self'", 'unpkg.com', "'unsafe-inline'"],
      'img-src': ["'self'", 'raw.githubusercontent.com'],
  },
  }),
  yoga as unknown as express.RequestHandler);

app.listen(3000, () => {
  console.log('Server listening on http://localhost:3000');
});


export default app;
