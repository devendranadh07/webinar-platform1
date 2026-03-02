import React from "react"

export default function Footer() {
  return (
    <footer className="mt-8 py-6 text-sm" style={{borderTop:'1px solid rgba(15,23,42,0.04)'}}>
      <div className="container flex flex-col md:flex-row justify-between items-center gap-4">
        <div style={{color:'var(--muted)'}}>© {new Date().getFullYear()} WebinarPlatform — Contact: hello@example.com</div>
        <div className="flex gap-3">
          <a href="#" style={{color:'var(--accent-3)'}}>Twitter</a>
          <a href="#" style={{color:'var(--accent-3)'}}>LinkedIn</a>
          <a href="#" style={{color:'var(--accent-3)'}}>GitHub</a>
        </div>
      </div>
    </footer>
  )
}
