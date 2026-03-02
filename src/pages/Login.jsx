import React, { useState } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import "./Login.css"

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [localError, setLocalError] = useState("")
  const [role, setRole] = useState("")
  const { login, loading, error } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  React.useEffect(() => {
    const params = new URLSearchParams(location.search)
    const r = params.get("role")
    if (r) setRole(r)
  }, [location.search])

  const validate = () => {
    if (!email) return "Email is required"
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Enter a valid email"
    if (!password) return "Password is required"
    if (password.length < 6) return "Password must be at least 6 characters"
    return null
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLocalError("")
    const v = validate()
    if (v) return setLocalError(v)

    try {
      const user = await login({ email, password })
      if (role && role !== user.role) {
        setLocalError(`Logged in as ${user.role} not ${role}`)
        return
      }

      if (user.role === "admin") navigate("/admin")
      else if (user.role === "faculty") navigate("/faculty-dashboard")
      else navigate("/student-dashboard")
    } catch (err) {
      // error set in context; nothing to do here
    }
  }

  return (
    <div className="login-container">
      <div className="login-left">
        <h1>Educational Webinar Platform</h1>
        <p>Learn. Attend. Grow.</p>
          <p className="text-sm mt-4">(demo accounts: admin@example.com/adminpass or student@example.com/studentpass)</p>
      </div>

      <div className="login-right">
        <div className="login-card">
          <h2>Login</h2>

          <form onSubmit={handleSubmit} aria-label="login-form">
            {localError && <div role="alert" className="error mb-2">{localError}</div>}
            {error && <div role="alert" className="error mb-2">{error}</div>}
            <label className="sr-only" htmlFor="login-email">Email</label>
            <input
              id="login-email"
              name="email"
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="email"
              required
            />

            <label className="sr-only" htmlFor="login-password">Password</label>
            <input
              id="login-password"
              name="password"
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-label="password"
              required
            />

            <label htmlFor="login-role" className="mt-2 block text-sm text-muted">
              Role (for redirect testing)
            </label>
            <select
              id="login-role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="mt-2 w-full"
              aria-label="role"
            >
              <option value="">Select role (for redirects)</option>
              <option value="user">Student</option>
              <option value="faculty">Faculty</option>
              <option value="admin">Admin</option>
            </select>

            <button type="submit" disabled={loading} className="mt-3">
              {loading ? "Logging in..." : "Login"}
            </button>
          <p className="mt-2 text-xs text-muted">* role may affect redirect</p>
          </form>

          <p className="login-footer">Forgot Password? | <a href="/register">Register</a></p>
        </div>
      </div>
    </div>
  )
}
