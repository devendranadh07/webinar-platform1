import React, { useEffect, useState } from "react"
import Layout from "../components/Layout"
import { Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import {
  getRegistrationsForUser,
  subscribeRegistered,
  deregisterWebinar,
} from "../data/registeredStore"

function RegisteredWebinars() {
  const { user } = useAuth()
  const [items, setItems] = useState(() => (user ? getRegistrationsForUser(user.id) : []))

  useEffect(() => {
    if (!user) return
    const unsubscribe = subscribeRegistered(() => {
      setItems(getRegistrationsForUser(user.id))
    })
    // initial load
    setItems(getRegistrationsForUser(user.id))
    return unsubscribe
  }, [user])

  return (
    <Layout>
      <h2>Registered Webinars</h2>

      <Link to="/student-dashboard">
        <button style={{ marginBottom: "20px" }}>
          ← Back
        </button>
      </Link>

      {items.length === 0 && <p>No registered webinars</p>}

      {items.map(({ webinar }) => (
        <div key={webinar.id} className="webinar-card">
          <h3>{webinar.title}</h3>
          <p>{webinar.date} | {webinar.time}</p>
          <p><b>Meeting ID:</b> {webinar.meetingId}</p>

          <a href={webinar.meetingLink} target="_blank" rel="noreferrer">
            <button>Join Meeting</button>
          </a>

          <button
            style={{ marginLeft: "10px", background: "#dc3545" }}
            onClick={() => deregisterWebinar(webinar.id, user.id)}
          >
            Deregister
          </button>
        </div>
      ))}
    </Layout>
  )
}

export default RegisteredWebinars
