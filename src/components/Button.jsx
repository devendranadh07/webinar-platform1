import React from "react"

export default function Button({ children, variant = "primary", className = "", ...props }) {
  const base = "px-4 py-2 rounded-md font-semibold focus:outline-none focus:ring-2"
  const styles =
    variant === "secondary"
      ? "bg-gray-700 text-white hover:bg-gray-600 focus:ring-gray-500"
      : "bg-gradient-to-r from-primary to-accent text-white hover:opacity-95 focus:ring-primary"

  return (
    <button className={`${base} ${styles} ${className}`} {...props}>
      {children}
    </button>
  )
}
