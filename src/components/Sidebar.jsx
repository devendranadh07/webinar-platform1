import React from "react"
import { Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

export default function Sidebar() {
  const { user } = useAuth()

  return (
    <aside className="sidebar">
      <ul>
        <li>
          <Link to="/resources">Resource Library</Link>
        </li>
        <li>
          <Link to="/webinar-player">Webinar Player</Link>
        </li>
        {user && user.role === "admin" && (
          <>
            <li>
              <Link to="/admin/schedule">Calendar</Link>
            </li>
            <li>
              <Link to="/admin/registrations">Registrations</Link>
            </li>
            <li>
              <Link to="/admin/analytics">Analytics</Link>
            </li>
          </>
        )}
      </ul>
    </aside>
  )
}
