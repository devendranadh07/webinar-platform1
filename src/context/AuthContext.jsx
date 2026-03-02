import React, { createContext, useContext, useState } from "react"
import { useNavigate } from "react-router-dom"
import mockUsers from "../data/mockUsers"

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const login = async ({ email, password, role }) => {
    setLoading(true)
    setError(null)
    // Simulated auth against mock users - replace with real API call
    await new Promise((r) => setTimeout(r, 600))
    // include users persisted in localStorage under 'mockUsers'
    let stored = []
    try { stored = JSON.parse(localStorage.getItem("mockUsers") || "[]") } catch (e) { stored = [] }
    const users = [...stored, ...mockUsers]
    const found = users.find(
      (u) => u.email === email && u.password === password && (!role || u.role === role)
    )
    if (found) {
      setUser(found)
      setLoading(false)
      return found
    } else {
      setError("Invalid email, password, or role")
      setLoading(false)
      throw new Error("Invalid credentials")
    }
  }
  const register = async ({ name, email, password, role = "user" }) => {
    setLoading(true)
    setError(null)
    await new Promise((r) => setTimeout(r, 600))
    // persist new user to localStorage so it survives reloads (still front-end only)
    const id = Date.now()
    const newUser = { id, name, email, password, role }
    try {
      const stored = JSON.parse(localStorage.getItem("mockUsers") || "[]")
      stored.push(newUser)
      localStorage.setItem("mockUsers", JSON.stringify(stored))
    } catch (e) {
      // ignore storage errors
    }
    // also keep in-memory for this session
    mockUsers.push(newUser)
    setUser(newUser)
    setLoading(false)
    return newUser
  }

  const logout = () => {
    setUser(null)
    navigate("/")
  }

  return (
    <AuthContext.Provider
      value={{ user, loading, error, login, logout, register }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}

export default AuthContext
