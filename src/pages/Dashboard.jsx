import { useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthProvider'

export default function Dashboard() {
  const auth = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    auth.logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="page-container">
      <div className="dashboard-card">
        <div className="flex-row">
          <div>
            <h2 style={{margin:0}}>Welcome to Student Dashboard</h2>
            <div className="welcome">Hello, {auth.user}!</div>
          </div>

          <div>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </div>
        </div>
      </div>
    </div>
  )
}
