import React, { useState } from "react"

export default function ChatBox({ moderated = false }) {
  const [messages, setMessages] = useState([
    { id: 1, user: "System", text: "Chat initialized (placeholder)" },
  ])
  const [text, setText] = useState("")

  const send = () => {
    if (!text.trim()) return
    setMessages((m) => [...m, { id: Date.now(), user: "You", text }])
    setText("")
  }

  return (
    <div className="card p-3" aria-label="chat-box">
      <h4>Chat {moderated ? "(Moderated)" : ""}</h4>
      <div className="chat-window h-40 overflow-y-auto mb-2 p-2 bg-[rgba(0,0,0,0.03)]">
        {messages.map((m) => (
          <div key={m.id} className="text-sm mb-1">
            <strong className="mr-2">{m.user}:</strong>
            <span>{m.text}</span>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          aria-label="chat-input"
          className="flex-1 px-2 py-1"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Write a message..."
        />
        <button onClick={send} className="px-3 py-1 bg-blue-500 text-white rounded">Send</button>
      </div>
    </div>
  )
}
