import React from "react"

export default function Poll({ question = "Placeholder poll question" }) {
  return (
    <div className="card p-3">
      <h4>Poll</h4>
      <p className="text-sm text-muted">{question}</p>
      <div className="flex gap-2 mt-2">
        <button className="px-3 py-2 rounded bg-blue-500 text-white">Option A</button>
        <button className="px-3 py-2 rounded bg-gray-200">Option B</button>
      </div>
      <p className="text-xs text-muted mt-2">(Polls are placeholders; integrate real-time backend later.)</p>
    </div>
  )
}
