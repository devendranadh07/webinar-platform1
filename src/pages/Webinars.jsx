import React from "react"
import webinars from "../data/webinars"
import WebinarCard from "../components/WebinarCard"

export default function Webinars() {
  return (
    <div className="container">
      <h2 className="mb-4">All Webinars</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {webinars.map((w) => (
          <WebinarCard key={w.id} webinar={w} />
        ))}
      </div>
    </div>
  )
}
