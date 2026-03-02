import React from "react"

export default function FormInput({ label, id, ...props }) {
  return (
    <label className="block">
      {label && <div className="text-sm mb-1 text-muted">{label}</div>}
      <input id={id} className="w-full p-3 rounded-md bg-[rgba(255,255,255,0.03)] border border-transparent focus:border-primary" {...props} />
    </label>
  )
}
