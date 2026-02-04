"use client"

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'

function Modal({ children, onClose }: { children: React.ReactNode; onClose?: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-slate-900 rounded-lg p-6 w-full max-w-md">
        <div className="flex justify-end">
          {onClose ? <button onClick={onClose} className="text-slate-400">Close</button> : null}
        </div>
        <div className="mt-2">{children}</div>
      </div>
    </div>
  )
}

export default function IdentityVerificationPage() {
  const router = useRouter()
  const [front, setFront] = useState<File | null>(null)
  const [back, setBack] = useState<File | null>(null)
  const [selfie, setSelfie] = useState<File | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [showConfirm, setShowConfirm] = useState(false)

  const maxSize = 5 * 1024 * 1024 // 5MB
  const allowedImageTypes = ['image/jpeg', 'image/png']
  const allowedIdTypes = [...allowedImageTypes, 'application/pdf']

  const handleFile = (f: File | null, setter: (f: File | null) => void, allowed: string[]) => {
    if (!f) return setter(null)
    if (!allowed.includes(f.type)) {
      setError('Unsupported file type')
      return
    }
    if (f.size > maxSize) {
      setError('File is too large (max 5MB)')
      return
    }
    setError(null)
    setter(f)
  }

  const handleSubmit = () => {
    if (!front || !selfie) {
      setError('Please provide required documents and selfie')
      return
    }

    // Simulate upload validation and show confirmation modal
    setShowConfirm(true)
  }

  const confirmAndReturn = () => {
    try {
      // mark verified
      localStorage.setItem('identityVerified', 'true')

      const rewarded = localStorage.getItem('identityRewarded') === 'true'
      if (!rewarded) {
        const cur = Number(localStorage.getItem('coins') || '0')
        localStorage.setItem('coins', String(cur + 100))
        localStorage.setItem('identityRewarded', 'true')
      }
    } catch (e) {
      // ignore
    }

    // navigate back to account
    router.push('/account')
  }

  return (
    <div className="p-4 space-y-4">
      <div className="text-lg font-semibold text-slate-200">Identity Verification</div>

      <div className="bg-slate-900 border border-slate-800 rounded-lg p-4 space-y-3">
        <div className="text-sm text-slate-400">Upload government ID or passport</div>

        <div className="flex gap-2">
          <label className="flex-1">
            <div className="text-sm text-slate-300 mb-1">Front</div>
            <input
              type="file"
              accept={allowedIdTypes.join(',')}
              onChange={(e) => handleFile(e.target.files?.[0] || null, setFront, allowedIdTypes)}
              className="w-full text-sm text-slate-200"
            />
            {front ? <div className="text-xs text-slate-400 mt-1">{front.name}</div> : null}
          </label>

          <label className="flex-1">
            <div className="text-sm text-slate-300 mb-1">Back (optional)</div>
            <input
              type="file"
              accept={allowedIdTypes.join(',')}
              onChange={(e) => handleFile(e.target.files?.[0] || null, setBack, allowedIdTypes)}
              className="w-full text-sm text-slate-200"
            />
            {back ? <div className="text-xs text-slate-400 mt-1">{back.name}</div> : null}
          </label>
        </div>

        <div className="mt-2">
          <div className="text-sm text-slate-300 mb-1">Selfie / Live Photo</div>
          <input
            type="file"
            accept={allowedImageTypes.join(',')}
            capture="user"
            onChange={(e) => handleFile(e.target.files?.[0] || null, setSelfie, allowedImageTypes)}
            className="w-full text-sm text-slate-200"
          />
          {selfie ? <div className="text-xs text-slate-400 mt-1">{selfie.name}</div> : null}
        </div>

        {error ? <div className="text-sm text-red-400">{error}</div> : null}

        <div className="flex justify-end">
          <button onClick={handleSubmit} className="px-4 py-2 rounded-md bg-green-500">Submit</button>
        </div>
      </div>

      {showConfirm && (
        <Modal onClose={() => setShowConfirm(false)}>
          <h3 className="text-lg font-semibold">Your documents are under review</h3>
          <p className="text-slate-300 mt-2">Thank you — you earned <strong className="text-green-400">+100 Coins</strong>.</p>
          <div className="mt-4 flex justify-end gap-2">
            <button onClick={() => setShowConfirm(false)} className="px-3 py-1 rounded-md border border-slate-700">Close</button>
            <button onClick={confirmAndReturn} className="px-3 py-1 rounded-md bg-green-500">Done</button>
          </div>
        </Modal>
      )}
    </div>
  )
}
