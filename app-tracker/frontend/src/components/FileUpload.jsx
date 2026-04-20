import { useState, useRef } from 'react'
import { uploadFile, getDownloadUrl } from '../api/applicationApi'

export default function FileUpload({ appId, fileType = 'resume', currentFileName, onUploaded }) {
  const [dragging, setDragging] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState(null)
  const inputRef = useRef()

  const label = fileType === 'resume' ? 'Resume' : 'Cover Letter'

  const handleFile = async (file) => {
    if (!file) return
    const allowed = ['application/pdf', 'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
    if (!allowed.includes(file.type)) {
      setError('Only PDF or Word documents allowed.')
      return
    }
    setError(null)
    setUploading(true)
    try {
      const res = await uploadFile(appId, file, fileType)
      onUploaded(res.data)
    } catch (err) {
      setError('Upload failed. Please try again.')
      console.error(err)
    } finally {
      setUploading(false)
    }
  }

  const onDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    handleFile(e.dataTransfer.files[0])
  }

  const storedPath = fileType === 'resume'
    ? currentFileName?.resumePath
    : currentFileName?.coverLetterPath

  const displayName = fileType === 'resume'
    ? currentFileName?.resumeFileName
    : currentFileName?.coverLetterFileName

  return (
    <div>
      <label className="label">{label}</label>

      {displayName ? (
        <div className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded">
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" className="text-green-600 flex-shrink-0">
            <path d="M4 4h8l4 4v8H4V4z" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M12 4v4h4" stroke="currentColor" strokeWidth="1.5"/>
          </svg>
          <span className="text-sm text-green-800 font-medium flex-1 truncate">{displayName}</span>
          <a
            href={getDownloadUrl(storedPath)}
            target="_blank"
            rel="noreferrer"
            className="text-xs text-green-700 hover:underline font-semibold"
          >
            Download
          </a>
        </div>
      ) : null}

      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
        className={`mt-2 border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
          dragging
            ? 'border-accent bg-orange-50'
            : 'border-ink-200 hover:border-accent hover:bg-ink-50'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.doc,.docx"
          className="hidden"
          onChange={(e) => handleFile(e.target.files[0])}
        />
        {uploading ? (
          <div className="flex flex-col items-center gap-2">
            <div className="w-5 h-5 border-2 border-accent border-t-transparent rounded-full animate-spin" />
            <span className="text-sm text-ink-500">Uploading…</span>
          </div>
        ) : (
          <>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="mx-auto mb-2 text-ink-400">
              <path d="M12 16V8m0 0-3 3m3-3 3 3M6 20h12a2 2 0 002-2V8l-6-6H6a2 2 0 00-2 2v14a2 2 0 002 2z"
                stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <p className="text-sm text-ink-500">
              {displayName ? `Replace ${label}` : `Upload ${label}`}
            </p>
            <p className="text-xs text-ink-400 mt-1">PDF or Word — max 10MB</p>
          </>
        )}
      </div>

      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
    </div>
  )
}
