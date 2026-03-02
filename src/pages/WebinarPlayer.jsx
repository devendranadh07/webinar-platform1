import React, { useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import webinars from "../data/webinars"
import { registerWebinar } from "../data/registeredStore"
import { useAuth } from "../context/AuthContext"
import Poll from "../components/Poll"
import Quiz from "../components/Quiz"
import ChatBox from "../components/ChatBox"

export default function WebinarPlayer() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [message, setMessage] = useState("")

  const webinar = id
    ? webinars.find((w) => String(w.id) === String(id))
    : webinars[0]

  const handleRegister = () => {
    if (!user) return navigate("/login")
    const res = registerWebinar(webinar, user.id)
    if (res === "exists") setMessage("You are already registered for this webinar.")
    else setMessage("Registration successful — check Registered Webinars.")
  }

  if (!webinar) return <div className="p-6">Webinar not found</div>

  return (
    <div className="player-page">
      <h2>{webinar.title}</h2>
      <div className="player-placeholder grid md:grid-cols-3 gap-4">
        <div className="video-box md:col-span-2 bg-black/80 p-6 rounded">
          <div className="text-white">Live stream placeholder</div>
          <p className="text-sm text-muted mt-2">{webinar.description}</p>

          <div className="mt-4">
            <button onClick={handleRegister} className="px-4 py-2 bg-blue-500 text-white rounded">
              Register for Webinar
            </button>
            {message && <div role="status" className="text-sm mt-2">{message}</div>}
          </div>
        </div>

        <aside className="player-sidebar space-y-3">
          <ChatBox />
          <Poll question={`Do you find ${webinar.title} relevant?`} />
          <Quiz />
        </aside>
      </div>
      {/* Backend integration: embed live stream SDK or HLS player here */}
    </div>
  )
}
