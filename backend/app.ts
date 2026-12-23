import express from 'express';
import logger from 'morgan';
import cors from 'cors';
import expensesRouter from './routes/expenses.ts';
import usersRouter from './routes/users.router.ts';
import categoriesRouter from './routes/categories.router.ts';
import { createYoga } from 'graphql-yoga';
import { schema } from './src/graphql/schema.ts';


const app = express();
app.use(
  cors({
    origin: ['http://localhost:5173', /\.onrender\.com$/],
  })
);
app.use(logger('dev'));
app.use(express.json());

app.get('/ping', (req, res) => {
  res.sendStatus(204);
});

app.use('/api', expensesRouter);
app.use('/api', usersRouter);
app.use('/api', categoriesRouter);

const yoga = createYoga({
  schema,
  graphqlEndpoint: '/graphql',
  // Désactive le CORS propre à Yoga pour respecter la même config cors() que tes routes REST
  cors: false,
  // Affiche les vraies erreurs en dev, les masque en production
  maskedErrors: process.env.NODE_ENV === 'production',
});

app.use(yoga.graphqlEndpoint, yoga);

app.listen(3000, () => {
  console.log('Server listening on http://localhost:3000');
});


export default app;
