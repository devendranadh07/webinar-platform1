import React, { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

export default function Register() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState("user")
  const [localError, setLocalError] = useState("")
  const { register, loading } = useAuth()
  const navigate = useNavigate()

  const validate = () => {
    if (!name || name.length < 2) return "Please enter your full name"
    if (!email) return "Email is required"
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Enter a valid email"
    if (!password || password.length < 6) return "Password must be at least 6 characters"
    return null
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLocalError("")
    const v = validate()
    if (v) return setLocalError(v)

    try {
      const user = await register({ name, email, password, role })
      if (user.role === "admin") navigate("/admin")
      else if (user.role === "faculty") navigate("/faculty-dashboard")
      else navigate("/student-dashboard")
    } catch (err) {
      setLocalError(err.message || "Registration failed")
    }
  }

  return (
    <div className="auth-page">
      <h2>Register</h2>
      <form onSubmit={handleSubmit} aria-label="register-form">
        <p className="small muted">Please complete all fields. Password must be at least 6 characters.</p>
        {localError && <div role="alert" className="error mb-2">{localError}</div>}
        <label>
          <span className="block-label">Name</span>
          <input
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            aria-label="name"
          />
        </label>
        <label>
          <span className="block-label">Email</span>
          <input
            type="email"
            placeholder="you@domain.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            aria-label="email"
          />
        </label>
        <label>
          <span className="block-label">Password</span>
          <input
            type="password"
            placeholder="At least 6 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            aria-label="password"
          />
        </label>
        <label>
          <span className="block-label">Role</span>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="user">Student</option>
            <option value="faculty">Faculty</option>
            <option value="admin">Admin</option>
          </select>
        </label>
        <div style={{ marginTop: 10 }}>
          <button type="submit" disabled={loading} className="primary-btn">
            {loading ? "Registering..." : "Register"}
          </button>
        </div>
      </form>
    </div>
  )
}
