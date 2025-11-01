// Mock API using localStorage for data persistence
const STORAGE_KEY = 'expense-tracker-data';

const getStorageData = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    const initial = {
      user: null,
      expenses: []
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
    return initial;
  }
  return JSON.parse(data);
};

const saveStorageData = (data) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

// Auth endpoints
export const login = async ({ email, password }) => {
  // Demo login - accept any email/password
  const user = { id: 1, email, username: email.split('@')[0] };
  const data = getStorageData();
  data.user = user;
  saveStorageData(data);
  return { token: 'demo-token' };
};

export const register = async ({ username, email, password }) => {
  const user = { id: 1, email, username };
  const data = getStorageData();
  data.user = user;
  saveStorageData(data);
  return { token: 'demo-token' };
};

export const getMe = async () => {
  const data = getStorageData();
  return data.user;
};

// Expense endpoints
export const getExpenses = async () => {
  const data = getStorageData();
  return data.expenses;
};

export const createExpense = async (expense) => {
  const data = getStorageData();
  const newExpense = {
    ...expense,
    _id: Date.now().toString(),
    createdAt: new Date().toISOString()
  };
  data.expenses.push(newExpense);
  saveStorageData(data);
  return newExpense;
};

export const updateExpense = async (id, expense) => {
  const data = getStorageData();
  const index = data.expenses.findIndex(e => e._id === id);
  if (index === -1) throw new Error('Expense not found');
  data.expenses[index] = { ...data.expenses[index], ...expense };
  saveStorageData(data);
  return data.expenses[index];
};

export const deleteExpense = async (id) => {
  const data = getStorageData();
  data.expenses = data.expenses.filter(e => e._id !== id);
  saveStorageData(data);
};

export const getStats = async () => {
  const data = getStorageData();
  const now = new Date();
  const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);

  const expenses = data.expenses.map(e => ({ ...e, date: new Date(e.date) }));
  const thisMonthExpenses = expenses.filter(e => e.date >= thisMonth && e.date <= now);
  const lastMonthExpenses = expenses.filter(e => e.date >= lastMonth && e.date < thisMonth);

  const byCategory = {};
  thisMonthExpenses.forEach(e => {
    byCategory[e.category] = (byCategory[e.category] || 0) + e.amount;
  });

  return {
    totalThisMonth: thisMonthExpenses.reduce((sum, e) => sum + e.amount, 0),
    totalPrevMonth: lastMonthExpenses.reduce((sum, e) => sum + e.amount, 0),
    byCategory: Object.entries(byCategory).map(([_id, total]) => ({ _id, total }))
  };
};