import React from "react"
import { Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import ToggleTheme from "./ToggleTheme"

export default function NavBar() {
  const { user, logout } = useAuth()

  return (
    <nav className="nav-bar">
      <div className="nav-left">
        <Link to="/" className="flex items-center gap-3">
          <div style={{width:34,height:34,borderRadius:999,background: 'linear-gradient(135deg, var(--accent), var(--accent-4))', boxShadow: '0 6px 18px rgba(155,93,229,0.12)'}}></div>
          <span className="font-semibold" style={{color:'var(--accent-4)'}}>Educational Webinar</span>
        </Link>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden lg:flex items-center gap-6 mr-4 text-sm">
          <Link to="/">Home</Link>
          <Link to="/webinars">Webinars</Link>
          <Link to="/resources">Resources</Link>
          {user && user.role === "user" && <Link to="/student-dashboard">Dashboard</Link>}
          {user && user.role === "faculty" && <Link to="/faculty-dashboard">Faculty</Link>}
          {user && <Link to="/payment">Payment</Link>}
          {user && user.role === "user" && <Link to="/certificate">Certificates</Link>}
          {/* Admin link shown only to admin users */}
          {user && user.role === "admin" && <Link to="/admin">Admin</Link>}
        </div>

        <ToggleTheme />

        <div className="nav-right flex items-center gap-3">
          {user ? (
            <>
              <span className="text-sm" style={{color:'var(--muted)'}}>{user.name}</span>
              <button onClick={logout} className="ml-2" style={{background:'linear-gradient(90deg,var(--accent),var(--accent-4))', padding:'8px 12px', borderRadius:8, color:'#fff', border:'none'}}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/register" style={{color:'var(--accent-3)', fontWeight:600}}>Register</Link>
              <Link to="/login" style={{color:'var(--accent-3)', fontWeight:600}}>Login</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
