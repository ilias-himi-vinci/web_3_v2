import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router';
import './index.css';
import Layout from './pages/Layout.tsx';
import Welcome from './pages/Welcome.tsx';
import ExpenseList from './pages/expenses/ExpenseList.tsx';
import ExpenseNew from './pages/expenses/ExpenseNew.tsx';
import ExpenseShow from './pages/expenses/ExpenseShow.tsx';
import { expenseListLoader } from './pages/expenses/ExpenseList.loader.ts';
import { expenseShowLoader } from './pages/expenses/ExpenseShow.loader.ts';
import { AuthProvider } from './contexts/AuthContext.tsx';
import Login from './pages/auth/Login.tsx';
import { ProtectedRoute } from './components/ProtectedRoute.tsx';

const router = createBrowserRouter([
  {
  Component: Layout,
  children: [
    // Pages publiques (tout le monde peut les voir)
    { index: true, Component: Welcome },
    { path: 'login', Component: Login },

    // Pages privées (protégées par le videur ProtectedRoute)
    {
      Component: ProtectedRoute,
      children: [
        { path: 'expenses', Component: ExpenseList, loader: expenseListLoader },
        { path: 'expenses/new', Component: ExpenseNew },
        { path: 'expenses/:id', Component: ExpenseShow, loader: expenseShowLoader },
      ],
    },
  ],
},
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);