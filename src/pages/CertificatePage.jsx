import React from "react"
import CertificateGenerator from "../components/CertificateGenerator"
import { useAuth } from "../context/AuthContext"
import webinars from "../data/webinars"

export default function CertificatePage() {
  const { user } = useAuth()

  return (
    <div className="container">
      <h2>Certificates</h2>
      <p>Select a webinar to download a certificate (placeholder).</p>
      <div className="grid md:grid-cols-2 gap-4">
        {webinars.map((w) => (
          <div key={w.id} className="p-2 border rounded">
            <h3>{w.title}</h3>
            <CertificateGenerator name={user?.name || "Attendee"} webinar={w} />
          </div>
        ))}
      </div>
    </div>
  )
}
