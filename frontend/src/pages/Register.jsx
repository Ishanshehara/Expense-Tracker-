import React, { useState } from 'react'
import axios from '../services/api'

export default function Register() {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.post('/auth/register', { username, email, password })
      localStorage.setItem('token', res.data.token)
      setMsg('Registered and logged in')
    } catch (err) {
      setMsg(err.response?.data?.msg || 'Registration failed')
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Register</h2>
      <form onSubmit={submit}>
        <div>
          <input placeholder="username" value={username} onChange={e => setUsername(e.target.value)} />
        </div>
        <div>
          <input placeholder="email" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div>
          <input placeholder="password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        </div>
        <button type="submit">Register</button>
      </form>
      <p>{msg}</p>
    </div>
  )
}
