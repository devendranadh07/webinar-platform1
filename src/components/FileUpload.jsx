import React, { useCallback, useState } from "react"

export default function FileUpload({ onFiles }) {
  const [hover, setHover] = useState(false)

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    setHover(false)
    const files = Array.from(e.dataTransfer.files)
    onFiles && onFiles(files)
  }, [onFiles])

  const handleChange = (e) => {
    const files = Array.from(e.target.files)
    onFiles && onFiles(files)
  }

  return (
    <div>
      <div
        onDragOver={(e) => { e.preventDefault(); setHover(true) }}
        onDragLeave={() => setHover(false)}
        onDrop={handleDrop}
        className={`p-6 border-2 rounded-md text-center ${hover ? 'border-accent' : 'border-dashed border-gray-600'}`}
      >
        <p className="mb-2">Drag & drop files here</p>
        <p className="text-sm text-muted">or</p>
        <div className="mt-3">
          <input type="file" multiple onChange={handleChange} />
        </div>
      </div>
    </div>
  )
}
