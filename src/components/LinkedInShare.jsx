import React from "react"

export default function LinkedInShare({ webinar }) {
  const share = () => {
    // Placeholder - open LinkedIn share URL in a new window
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`
    window.open(url, "_blank", "noopener")
  }

  return (
    <button onClick={share} className="px-3 py-2 bg-blue-700 text-white rounded">Share on LinkedIn</button>
  )
}
