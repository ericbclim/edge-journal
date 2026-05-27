// src/core/components/Modal.jsx
// Controlled modal component. Parent manages open/close state via uiStore.

import { useEffect } from 'react'

export function Modal({ isOpen, onClose, title, children, maxWidth = 'max-w-lg' }) {
  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [isOpen, onClose])

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.4)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className={`
        bg-[var(--bg-surface)] border border-[var(--border)]
        rounded-[var(--radius-lg)] w-full ${maxWidth}
        max-h-[90vh] overflow-y-auto
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-5 pb-0">
          <h2 className="text-[15px] font-medium text-[var(--text-primary)]">
            {title}
          </h2>
          <button
            onClick={onClose}
            className="
              text-[var(--text-muted)] hover:text-[var(--text-primary)]
              text-xl leading-none p-1 cursor-pointer bg-transparent border-none
            "
          >
            ×
          </button>
        </div>

        {/* Body */}
        <div className="p-5">
          {children}
        </div>
      </div>
    </div>
  )
}