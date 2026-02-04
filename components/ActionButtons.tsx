"use client"

import React from 'react'

interface ActionButtonsProps {
  className?: string
  onTransferIn?: () => void
  onTransferOut?: () => void
}

export default function ActionButtons({ className = '', onTransferIn, onTransferOut }: ActionButtonsProps) {
  const handleTransferOut = () => {
    onTransferOut?.()
  }

  const handleTransferIn = () => {
    onTransferIn?.()
  }

  return (
    <div className={`flex gap-3 ${className}`}>
      <button
        onClick={handleTransferOut}
        className="flex-1 px-6 py-2 rounded-full border border-green-500 text-green-500 font-medium text-sm hover:bg-green-500/10 transition-colors duration-150"
        data-testid="transfer-out"
      >
        Transfer Out
      </button>
      
      <button
        onClick={handleTransferIn}
        className="flex-1 px-6 py-2 rounded-full bg-green-500 text-white font-medium text-sm hover:bg-green-600 transition-colors duration-150"
        data-testid="transfer-in"
      >
        Transfer In
      </button>
    </div>
  )
}

