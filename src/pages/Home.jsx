import React, { useEffect } from "react"
import "../styles/Home.css"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import webinars from "../data/webinars"
import WebinarCard from "../components/WebinarCard"

export default function Home() {
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!user) {
      navigate("/login")
    }
  }, [user, navigate])

  return (
    <div>
      <div className="home-hero">
        <div className="hero-inner container">
          <header className="hero-title text-center">
            <h1>Educational Webinar Platform</h1>
            <p className="muted">Learn. Attend. Grow.</p>
          </header>

          <div className="hero-cta" style={{marginTop:16}}>
            <p className="muted">Join live workshops and on-demand sessions from expert instructors. Browse upcoming webinars or register to host your own.</p>
            <div style={{marginTop:12}}>
              <Link to="/webinars"><button className="seg-search">Browse Webinars</button></Link>
            </div>
          </div>

          <div className="hero-graphic">
            <div className="hero-illustration">{/* Placeholder for hero illustration */}</div>
          </div>

        </div>
      </div>

      <div className="container mt-8">
        {/* Login Buttons (example) */}
        <div style={{ marginBottom: "30px" }}>
          <Link to="/login?role=user">
            <button style={{ marginRight: "10px" }}>Student Login</button>
          </Link>

          <Link to="/login?role=faculty">
            <button>Faculty Login</button>
          </Link>
        </div>

        {/* Webinar Section */}
        <h2 className="mb-4">Upcoming Webinars</h2>

        <div className="grid md:grid-cols-2 gap-4">
          {webinars.map((webinar) => (
            <WebinarCard key={webinar.id} webinar={webinar} />
          ))}
        </div>
      </div>
    </div>
  )
}