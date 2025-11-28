import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthProvider'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const auth = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (auth.isAuthenticated) navigate('/dashboard', { replace: true })
  }, [auth.isAuthenticated, navigate])

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    const ok = auth.login(username.trim(), password)
    if (ok) {
      navigate('/dashboard', { replace: true })
    } else {
      setError('Invalid username or password')
    }
  }

  return (
    <div className="page-container">
      <div className="auth-card">
        <div className="auth-header">
          <div className="brand">S</div>
          <div>
            <h2 className="title">Student Portal Login</h2>
            <div className="muted">Sign in to access your dashboard</div>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Username</label>
            <input
              className="input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              name="username"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              className="input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              name="password"
              required
            />
          </div>

          <div className="actions">
            <button className="btn primary" type="submit">Login</button>
            <button type="button" className="btn ghost" onClick={() => { setUsername('student'); setPassword('12345') }}>Auto-fill</button>
          </div>
        </form>

        {error && <p style={{ color: 'salmon', marginTop: 12 }}>{error}</p>}

        <div className="note">Demo credentials: <strong>student</strong> / <strong>12345</strong></div>
      </div>
    </div>
  )
}
