import React from "react"
import Sidebar from "../components/Sidebar"
import webinars from "../data/webinars"
import { useAuth } from "../context/AuthContext"
import Card from "../components/Card"

export default function UserDashboard() {
  const { user } = useAuth()

  // Simple split of upcoming vs past by date
  const upcoming = webinars.filter((w) => new Date(w.date) > new Date())
  const past = webinars.filter((w) => new Date(w.date) <= new Date())

  return (
    <div className="page-grid">
      <Sidebar />

      <main>
        <h2 className="mb-3">{user ? `Welcome, ${user.name}` : "Dashboard"}</h2>

        <section className="mb-4">
          <h3 className="mb-2">Upcoming Events</h3>
          <div className="grid gap-3">
            {upcoming.map((w) => (
              <Card key={w.id} className="flex justify-between items-center">
                <div>
                  <strong>{w.title}</strong>
                  <div className="text-sm text-muted">{new Date(w.date).toLocaleString()}</div>
                </div>
                <div className="text-sm">{w.duration} mins</div>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <h3 className="mb-2">Past Events</h3>
          <div className="grid gap-3">
            {past.map((w) => (
              <Card key={w.id}>{w.title}</Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
