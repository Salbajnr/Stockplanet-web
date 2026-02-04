"use client"

import React, { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

interface BalanceCardProps {
  amount?: number
  currency?: string
  fxRate?: number // amount * fxRate -> local currency
  className?: string
  onDetails?: () => void
}

export default function BalanceCard({ amount = 0, currency = 'USD', fxRate = 0, className = '', onDetails }: BalanceCardProps) {
  const [visible, setVisible] = useState(true)

  const formatted = (val: number) => {
    return val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  }

  return (
    <div className={`bg-slate-900 border border-slate-800 rounded-lg p-4 ${className}`}>
      <div className="flex items-start justify-between">
        <div>
          <div className="text-sm text-slate-400">Total Balance</div>
          <div className="flex items-center gap-3 mt-1">
            <div className="text-2xl font-semibold text-white">
              {visible ? `$${formatted(amount)}` : <span className="text-lg text-slate-500">••••••</span>}
            </div>
            <div className="text-sm text-slate-400">≈ {visible ? `${formatted(amount * fxRate)} NGN` : '•••••'}</div>
          </div>
        </div>

        <div className="flex flex-col items-end gap-2">
          <button
            aria-pressed={!visible}
            aria-label={visible ? 'Hide balance' : 'Show balance'}
            onClick={() => setVisible(v => !v)}
            className="p-2 rounded-md hover:bg-slate-800 text-slate-300"
            data-testid="toggle-eye"
          >
            {visible ? (
              <Eye className="h-5 w-5 text-slate-200" />
            ) : (
              <EyeOff className="h-5 w-5 text-slate-200" />
            )}
          </button>

          <button
            onClick={(e) => {
              e.preventDefault()
              onDetails?.()
            }}
            className="text-sm text-green-400 hover:underline"
            data-testid="details-link"
          >
            Details
          </button>
        </div>
      </div>

      <div className="mt-4 bg-gradient-to-r from-slate-800 via-slate-900 to-slate-800 border border-slate-800 rounded-md p-3">
        <div className="text-sm text-slate-300"><strong className="text-green-400">Promo:</strong> Today's highest annualized rate is <span className="font-semibold text-green-400">20%</span></div>
      </div>
    </div>
  )
}
