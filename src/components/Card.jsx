import React from "react"

export default function Card({ children, className = "" }) {
  // Uses local .card styles and Tailwind fallback utility classes for spacing
  return (
    <div className={`card p-4 rounded-lg ${className}`}>{children}</div>
  )
}
