import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return localStorage.getItem('student_user') || null
    } catch (e) {
      return null
    }
  })

  const login = (username, password) => {
    // Demo credentials matching the PHP example
    const validUser = 'student'
    const validPass = '12345'

    if (username === validUser && password === validPass) {
      setUser(username)
      try {
        localStorage.setItem('student_user', username)
      } catch (e) {}
      return true
    }

    return false
  }

  const logout = () => {
    setUser(null)
    try {
      localStorage.removeItem('student_user')
    } catch (e) {}
  }

  const value = {
    user,
    login,
    logout,
    isAuthenticated: !!user,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}
