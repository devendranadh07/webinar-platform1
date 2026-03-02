import React, { useState } from "react"
import mockResources from "../data/mockResources"
import Card from "../components/Card"
import Button from "../components/Button"
import FormInput from "../components/FormInput"
import CertificateGenerator from "../components/CertificateGenerator"
import LinkedInShare from "../components/LinkedInShare"
import { useAuth } from "../context/AuthContext"
import webinars from "../data/webinars"

export default function ResourceLibrary() {
  const [query, setQuery] = useState("")
  const { user } = useAuth()

  const filtered = mockResources.filter((r) =>
    r.title.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div>
      <h2 className="mb-4">Resource Library</h2>

      <Card className="mb-4">
        <div className="flex gap-3">
          <FormInput label="Search" value={query} onChange={(e) => setQuery(e.target.value)} />
          <Button variant="secondary">Filter</Button>
        </div>
      </Card>

      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map((r) => (
          <Card key={r.id} className="flex justify-between items-center">
            <div>
              <strong>{r.title}</strong>
              <div className="text-sm text-muted">Type: {r.type}</div>
            </div>

            <div className="flex gap-2">
              <Button>Download</Button>
              <Button variant="secondary">Share</Button>
              <LinkedInShare webinar={r} />
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-6">
        <h3>Certificates</h3>
        <div className="grid gap-3">
          {webinars.map((w) => (
            <Card key={w.id} className="flex justify-between items-center">
              <div>
                <strong>{w.title}</strong>
                <div className="text-sm text-muted">{new Date(w.date).toLocaleDateString()}</div>
              </div>
              <CertificateGenerator name={user?.name || "Attendee"} webinar={w} />
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
