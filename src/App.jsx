import React, { useState, useEffect } from 'react'
import {
  Box,
  Container,
  Typography,
  Paper,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Grid,
  Card,
  CardContent,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
} from '@mui/material'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'
import { Delete, Edit, AttachMoney, TrendingUp, Category, CalendarToday } from '@mui/icons-material'
import { Bar, Doughnut } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
)

const categories = [
  'Food & Dining',
  'Transportation',
  'Entertainment',
  'Bills & Utilities',
  'Shopping',
  'Healthcare',
  'Travel',
  'Education',
  'Other'
]

const theme = createTheme({
  palette: {
    primary: {
      main: '#2196f3',
    },
    secondary: {
      main: '#ff4081',
    },
    background: {
      default: '#f5f5f5',
    },
  },
})

function App() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('expenses')
    return saved ? JSON.parse(saved) : []
  })
  
  const [form, setForm] = useState({
    title: '',
    amount: '',
    category: '',
    date: new Date(),
    notes: ''
  })
  
  const [editingExpense, setEditingExpense] = useState(null)
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(5)
  const [stats, setStats] = useState({
    total: 0,
    byCategory: {},
    recent: []
  })

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses))
    calculateStats()
  }, [expenses])

  const calculateStats = () => {
    const total = expenses.reduce((sum, exp) => sum + Number(exp.amount), 0)
    const byCategory = expenses.reduce((acc, exp) => {
      acc[exp.category] = (acc[exp.category] || 0) + Number(exp.amount)
      return acc
    }, {})
    const recent = [...expenses].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5)
    setStats({ total, byCategory, recent })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title || !form.amount || !form.category) return

    const expense = {
      id: editingExpense ? editingExpense.id : Date.now(),
      ...form,
      amount: Number(form.amount),
      date: form.date.toISOString()
    }

    if (editingExpense) {
      setExpenses(expenses.map(e => e.id === expense.id ? expense : e))
    } else {
      setExpenses([...expenses, expense])
    }

    setForm({
      title: '',
      amount: '',
      category: '',
      date: new Date(),
      notes: ''
    })
    setEditingExpense(null)
  }

  const handleEdit = (expense) => {
    setEditingExpense(expense)
    setForm({
      ...expense,
      date: new Date(expense.date)
    })
  }

  const handleDelete = (id) => {
    setExpenses(expenses.filter(expense => expense.id !== id))
  }

  const chartData = {
    labels: Object.keys(stats.byCategory),
    datasets: [
      {
        data: Object.values(stats.byCategory),
        backgroundColor: [
          '#FF6384',
          '#36A2EB',
          '#FFCE56',
          '#4BC0C0',
          '#9966FF',
          '#FF9F40',
          '#FF99CC',
          '#99CCFF',
          '#99FF99'
        ]
      }
    ]
  }

  return (
    <ThemeProvider theme={theme}>
      <LocalizationProvider dateAdapter={AdapterDateFns}>
        <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', py: 4 }}>
          <Container>
            <Typography variant="h3" gutterBottom sx={{ textAlign: 'center', color: 'primary.main' }}>
              Expense Tracker
            </Typography>

            {/* Stats Cards */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
              <Grid item xs={12} md={4}>
                <Card>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <AttachMoney color="primary" />
                      <Typography variant="h6">Total Expenses</Typography>
                    </Box>
                    <Typography variant="h4">${stats.total.toFixed(2)}</Typography>
                  </CardContent>
                </Card>
              </Grid>
              
              <Grid item xs={12} md={8}>
                <Card>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Category color="primary" />
                      <Typography variant="h6">Expenses by Category</Typography>
                    </Box>
                    <Box sx={{ height: 200 }}>
                      <Doughnut data={chartData} options={{ maintainAspectRatio: false }} />
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            {/* Add/Edit Expense Form */}
            <Paper sx={{ p: 3, mb: 4 }}>
              <Typography variant="h6" gutterBottom>
                {editingExpense ? 'Edit Expense' : 'Add New Expense'}
              </Typography>
              <form onSubmit={handleSubmit}>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Title"
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                      required
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      type="number"
                      label="Amount"
                      value={form.amount}
                      onChange={(e) => setForm({ ...form, amount: e.target.value })}
                      required
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <FormControl fullWidth required>
                      <InputLabel>Category</InputLabel>
                      <Select
                        value={form.category}
                        onChange={(e) => setForm({ ...form, category: e.target.value })}
                      >
                        {categories.map(cat => (
                          <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <DatePicker
                      label="Date"
                      value={form.date}
                      onChange={(newDate) => setForm({ ...form, date: newDate })}
                      renderInput={(params) => <TextField {...params} fullWidth />}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Notes"
                      multiline
                      rows={2}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Button 
                      type="submit" 
                      variant="contained" 
                      color="primary"
                      fullWidth
                    >
                      {editingExpense ? 'Update Expense' : 'Add Expense'}
                    </Button>
                  </Grid>
                </Grid>
              </form>
            </Paper>

            {/* Expenses Table */}
            <Paper>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Date</TableCell>
                      <TableCell>Title</TableCell>
                      <TableCell>Category</TableCell>
                      <TableCell align="right">Amount</TableCell>
                      <TableCell align="right">Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {expenses
                      .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                      .map((expense) => (
                        <TableRow key={expense.id}>
                          <TableCell>{new Date(expense.date).toLocaleDateString()}</TableCell>
                          <TableCell>{expense.title}</TableCell>
                          <TableCell>{expense.category}</TableCell>
                          <TableCell align="right">${Number(expense.amount).toFixed(2)}</TableCell>
                          <TableCell align="right">
                            <IconButton onClick={() => handleEdit(expense)} color="primary">
                              <Edit />
                            </IconButton>
                            <IconButton onClick={() => handleDelete(expense.id)} color="error">
                              <Delete />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
              <TablePagination
                component="div"
                count={expenses.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={(e, newPage) => setPage(newPage)}
                onRowsPerPageChange={(e) => {
                  setRowsPerPage(parseInt(e.target.value, 10));
                  setPage(0);
                }}
              />
            </Paper>
          </Container>
        </Box>
      </LocalizationProvider>
    </ThemeProvider>
  )
}

export default App