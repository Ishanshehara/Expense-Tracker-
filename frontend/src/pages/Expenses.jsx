import React, { useEffect, useState } from 'react'
import axios from '../services/api'

const demoExpenses = [
  { _id: 'd1', title: 'Groceries', amount: 45.2, category: 'food', date: new Date().toISOString() },
  { _id: 'd2', title: 'Bus ticket', amount: 2.5, category: 'transportation', date: new Date().toISOString() },
  { _id: 'd3', title: 'Movie', amount: 12, category: 'entertainment', date: new Date().toISOString() }
]

export default function Expenses(){
  const [expenses, setExpenses] = useState([])
  const [form, setForm] = useState({ title:'', amount:'', category:'other', date: new Date().toISOString().slice(0,10) })
  const [errorMsg, setErrorMsg] = useState('')

  const fetch = async ()=>{
    try{
      const token = localStorage.getItem('token')
      const res = await axios.get('/expenses', { headers: { Authorization: `Bearer ${token}` } })
      setExpenses(res.data)
    }catch(err){
      // Show demo data when backend not reachable
      setErrorMsg('Unable to reach backend API — showing demo expenses. Start backend (and MongoDB) to enable full functionality.')
      setExpenses(demoExpenses)
    }
  }
  useEffect(()=>{ fetch() }, [])

  const add = async (e)=>{
    e.preventDefault()
    try{
      const token = localStorage.getItem('token')
      await axios.post('/expenses', { ...form, amount: Number(form.amount), date: new Date(form.date) }, { headers: { Authorization: `Bearer ${token}` } })
      setForm({ title:'', amount:'', category:'other', date: new Date().toISOString().slice(0,10) })
      fetch()
    }catch(err){
      console.error(err)
      setErrorMsg('Failed to save expense to backend — check server. The UI will still accept demo operations locally.')
    }
  }

  const remove = async (id)=>{
    try{
      const token = localStorage.getItem('token')
      await axios.delete(`/expenses/${id}`, { headers: { Authorization: `Bearer ${token}` } })
      fetch()
    }catch(err){
      // fallback: remove locally from demo data
      setExpenses(prev => prev.filter(x => x._id !== id))
      setErrorMsg('Failed to delete on backend; removed locally (demo mode).')
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Expenses</h2>
      {errorMsg && (
        <div style={{ background: '#ffe', padding: 10, border: '1px solid #f0c', marginBottom: 12 }}>
          <strong>{errorMsg}</strong>
        </div>
      )}
      <form onSubmit={add} style={{ marginBottom: 12 }}>
        <input placeholder="title" value={form.title} onChange={e=>setForm({...form, title: e.target.value})} />
        <input placeholder="amount" value={form.amount} onChange={e=>setForm({...form, amount: e.target.value})} />
        <select value={form.category} onChange={e=>setForm({...form, category: e.target.value})}>
          <option value="food">Food</option>
          <option value="transportation">Transportation</option>
          <option value="entertainment">Entertainment</option>
          <option value="bills">Bills</option>
          <option value="shopping">Shopping</option>
          <option value="healthcare">Healthcare</option>
          <option value="other">Other</option>
        </select>
        <input type="date" value={form.date} onChange={e=>setForm({...form, date: e.target.value})} />
        <button type="submit">Add</button>
      </form>

      <ul>
        {expenses.map(exp => (
          <li key={exp._id}>
            {exp.title} - {exp.amount} - {new Date(exp.date).toLocaleDateString()}
            <button onClick={()=>remove(exp._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
