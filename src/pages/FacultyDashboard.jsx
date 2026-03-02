import React, { useState, useEffect } from "react"
import Layout from "../components/Layout"
import webinarsData from "../data/webinars"
import mockUsers from "../data/mockUsers"
import {
  getRegistrationsForWebinar,
} from "../data/registeredStore"

function FacultyDashboard() {
  const [webinars, setWebinars] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({ title: "", date: "", time: "", speaker: "" })
  const [expandedId, setExpandedId] = useState(null)

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("webinars") || "null")
      if (Array.isArray(stored) && stored.length) {
        setWebinars(stored)
        return
      }
    } catch (e) {}
    setWebinars(webinarsData)
  }, [])

  const persist = (list) => {
    setWebinars(list)
    try { localStorage.setItem("webinars", JSON.stringify(list)) } catch (e) {}
  }

  const handleAdd = () => {
    const id = Date.now()
    const newWebinar = {
      id,
      title: formData.title,
      speaker: formData.speaker,
      date: formData.date,
      time: formData.time,
    }
    persist([...webinars, newWebinar])
    setFormData({ title: "", date: "", time: "" })
    setShowForm(false)
  }

  const handleDelete = (id) => {
    if (window.confirm("Remove this webinar?")) {
      persist(webinars.filter(w => w.id !== id))
    }
  }

  const handleEdit = (id) => {
    const wh = webinars.find(w => w.id === id)
    if (!wh) return
    const title = prompt("Title:", wh.title)
    const speaker = prompt("Speaker:", wh.speaker || "")
    const date = prompt("Date:", wh.date)
    const time = prompt("Time:", wh.time)
    if (title != null && speaker != null && date != null && time != null) {
      const updated = webinars.map(w =>
        w.id === id ? { ...w, title, speaker, date, time } : w
      )
      persist(updated)
    }
  }

  const getStudentNames = (webinarId) => {
    const regs = getRegistrationsForWebinar(webinarId)
    if (!regs.length) return []
    // combine mockUsers and stored ones
    let users = []
    try { users = JSON.parse(localStorage.getItem("mockUsers") || "[]") } catch (e) {}
    users = [...users, ...mockUsers]
    return regs
      .map(r => users.find(u => u.id === r.userId))
      .filter(Boolean)
      .map(u => u.name)
  }

  return (
    <Layout>
      <h2>Faculty Dashboard</h2>
      <p>Manage Your Webinars</p>

      <button onClick={() => setShowForm(s => !s)}>
        {showForm ? "Cancel" : "+ Add New Webinar"}
      </button>

      {showForm && (
        <div style={{ marginTop: 12 }}>
          <input
            placeholder="Title"
            value={formData.title}
            onChange={e => setFormData({ ...formData, title: e.target.value })}
          />
          <input
            placeholder="Speaker"
            value={formData.speaker}
            onChange={e => setFormData({ ...formData, speaker: e.target.value })}
          />
          <input
            placeholder="Date"
            type="date"
            value={formData.date}
            onChange={e => setFormData({ ...formData, date: e.target.value })}
          />
          <input
            placeholder="Time"
            type="time"
            value={formData.time}
            onChange={e => setFormData({ ...formData, time: e.target.value })}
          />
          <button onClick={handleAdd}>Save</button>
        </div>
      )}

      <div style={{ marginTop: 24 }}>
        {webinars.map(w => (
          <div key={w.id} className="webinar-card" style={{ marginBottom: 12 }}>
            <h3>{w.title}</h3>
            <p>{w.date} {w.time}</p>
            <button onClick={() => handleEdit(w.id)}>Edit</button>
            <button onClick={() => handleDelete(w.id)} style={{marginLeft:8}}>Delete</button>
            <button
              onClick={() => setExpandedId(expandedId === w.id ? null : w.id)}
              style={{marginLeft:8}}
            >
              {expandedId === w.id ? "Hide" : "View Students"}
            </button>
            {expandedId === w.id && (
              <div style={{ marginTop: 8, padding: 8, background: "#f1f1f1" }}>
                <strong>Students:</strong>
                <ul>
                  {getStudentNames(w.id).map((name, idx) => (
                    <li key={idx}>{name}</li>
                  ))}
                  {getStudentNames(w.id).length === 0 && <li>None</li>}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </Layout>
  )
}

export default FacultyDashboard