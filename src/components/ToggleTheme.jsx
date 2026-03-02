import React from "react"
import { useTheme } from "../context/ThemeContext"

export default function ToggleTheme() {
  const { theme, toggle } = useTheme()

  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="px-3 py-1 rounded bg-[rgba(255,255,255,0.03)]"
    >
      {theme === "dark" ? "Light" : "Dark"}
    </button>
  )
}
