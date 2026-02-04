"use client"

import React, { useState } from 'react'

type TabKey = 'trading' | 'investment'

interface AccountTabsProps {
  initial?: TabKey
  onChange?: (tab: TabKey) => void
  className?: string
}

export default function AccountTabs({ initial = 'investment', onChange, className = '' }: AccountTabsProps) {
  const [active, setActive] = useState<TabKey>(initial)

  function handleSelect(tab: TabKey) {
    if (tab === active) return
    setActive(tab)
    onChange?.(tab)
  }

  return (
    <div className={`flex items-center bg-slate-900 rounded-md h-12 px-2 ${className}`}> 
      <div role="tablist" aria-label="Account type tabs" className="flex gap-2 w-full">
        <button
          role="tab"
          aria-selected={active === 'trading'}
          onClick={() => handleSelect('trading')}
          data-testid="tab-trading"
          className={`relative flex-1 flex items-center justify-center text-sm font-medium h-full transition-colors duration-150
            ${active === 'trading' ? 'text-green-400' : 'text-slate-300'}`}
        >
          <span>Trading Account</span>
          {active === 'trading' && (
            <span className="absolute left-0 right-0 -bottom-0.5 h-1.5 bg-green-500 rounded-t-md" />
          )}
        </button>

        <button
          role="tab"
          aria-selected={active === 'investment'}
          onClick={() => handleSelect('investment')}
          data-testid="tab-investment"
          className={`relative flex-1 flex items-center justify-center text-sm font-medium h-full transition-colors duration-150
            ${active === 'investment' ? 'text-green-400' : 'text-slate-300'}`}
        >
          <span>Investment Account</span>
          {active === 'investment' && (
            <span className="absolute left-0 right-0 -bottom-0.5 h-1.5 bg-green-500 rounded-t-md" />
          )}
        </button>
      </div>
    </div>
  )
}
