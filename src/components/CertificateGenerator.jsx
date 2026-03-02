import React from "react"

export default function CertificateGenerator({ name = "Attendee", webinar = { title: "Webinar" } }) {
  const download = () => {
    // Placeholder: real generation would produce a PDF on the server or client-side canvas
    const content = `Certificate of Completion\n\nThis certifies that ${name} attended ${webinar.title}`
    const blob = new Blob([content], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${webinar.title.replace(/\s+/g, "_")}_certificate.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="card p-3">
      <h4>Certificate</h4>
      <p className="text-sm text-muted">Download a certificate placeholder for attending the webinar.</p>
      <button onClick={download} className="mt-2 px-3 py-2 bg-indigo-600 text-white rounded">Download Certificate</button>
    </div>
  )
}
