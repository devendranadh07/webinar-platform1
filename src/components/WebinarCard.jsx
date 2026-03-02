import "./WebinarCard.css"
import { useState, useEffect } from "react"
import { useAuth } from "../context/AuthContext"
import {
  registerWebinar,
  deregisterWebinar,
  isRegistered,
  subscribeRegistered,
} from "../data/registeredStore"

function WebinarCard({ webinar }) {
  const [registered, setRegistered] = useState(false)

  const { user } = useAuth()

  useEffect(() => {
    if (!user) return
    setRegistered(isRegistered(webinar.id, user.id))
    const unsubscribe = subscribeRegistered(() => {
      setRegistered(isRegistered(webinar.id, user.id))
    })
    return unsubscribe
  }, [webinar.id, user])

  const canRegister = user && user.role === "user"

  const toggle = () => {
    if (!canRegister) return
    if (registered) {
      deregisterWebinar(webinar.id, user.id)
      setRegistered(false)
    } else {
      registerWebinar(webinar, user.id)
      setRegistered(true)
    }
  }

  return (
    <div className="webinar-card">
      <div
        className="card-header"
        style={{
          background: "linear-gradient(90deg,var(--accent),var(--accent-4))",
        }}
      >
        <h3 style={{ color: "#fff" }}>{webinar.title}</h3>
      </div>
      <div className="card-body">
        <p style={{ color: "var(--muted)" }}>
          Speaker: <strong style={{ color: "var(--text)" }}>{webinar.speaker}</strong>
        </p>
        <p style={{ color: "var(--muted)" }}>
          {webinar.date} | {webinar.time}
        </p>
        <div style={{ marginTop: 12 }}>
          <button onClick={toggle} className="register-btn" disabled={!canRegister}>
            {registered ? "Deregister" : "Register"}
          </button>
          {registered && (
            <span className="text-sm text-green-500 ml-2">
              Registered
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export default WebinarCard