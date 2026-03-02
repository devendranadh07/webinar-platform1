import React from "react"
import Sidebar from "../components/Sidebar"
import webinars from "../data/webinars"
import mockResources from "../data/mockResources"
import FileUpload from "../components/FileUpload"
import Card from "../components/Card"
import Button from "../components/Button"

export default function AdminDashboard() {
  const handleFiles = (files) => {
    // TODO: Upload files to backend and attach to webinar
    console.log("Files to upload:", files)
  }

  return (
    <div className="page-grid">
      <Sidebar />

      <main>
        <h2 className="mb-4">Admin Dashboard</h2>

        <section aria-label="calendar" className="mb-6">
          <h3 className="mb-2">Calendar</h3>
          <Card className="mb-4">Calendar UI placeholder — integrate FullCalendar or scheduler here.</Card>
        </section>

        <section aria-label="registrations" className="mb-6">
          <h3 className="mb-2">Registrations</h3>
          <Card>
            <div className="flex justify-between items-center mb-3">
              <div className="flex gap-2">
                <input placeholder="Search" className="px-3 py-2 rounded bg-[rgba(255,255,255,0.03)]" />
                <select className="px-3 py-2 rounded bg-[rgba(255,255,255,0.03)]">
                  <option>All webinars</option>
                </select>
              </div>
              <Button>Export CSV</Button>
            </div>

            {webinars.map((w) => (
              <div key={w.id} className="py-2 border-b border-gray-800 flex justify-between items-center">
                <div>
                  <strong>{w.title}</strong>
                  <div className="text-sm text-muted">{new Date(w.date).toLocaleString()}</div>
                </div>
                <div className="text-sm">Attendees: {w.attendees.length}</div>
              </div>
            ))}
          </Card>
        </section>

        <section aria-label="file-upload" className="mb-6">
          <h3 className="mb-2">File Upload (post-event resources)</h3>
          <Card>
            <FileUpload onFiles={handleFiles} />
            <p className="text-sm text-muted mt-2">Files will be stored and linked to webinar records (backend needed).</p>
          </Card>
        </section>

        <section aria-label="analytics">
          <h3 className="mb-2">Analytics</h3>
          <Card>Charts placeholder — integrate Chart.js or Recharts here for attendance and engagement.</Card>
        </section>
      </main>
    </div>
  )
}
