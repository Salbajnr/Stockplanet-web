"use client"

import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

type Coupon = { id: string; title: string; expires: string; coins: number }

const MOCK: Coupon[] = [
  { id: 'c1', title: '5% off trade fee', expires: '2026-03-01', coins: 0 },
  { id: 'c2', title: '₦500 cashback', expires: '2026-02-28', coins: 50 },
  { id: 'c3', title: 'Free withdrawal', expires: '2026-04-15', coins: 20 }
]

export default function CouponsPage() {
  const router = useRouter()
  const [redeemed, setRedeemed] = useState<Record<string, boolean>>({})

  useEffect(() => {
    try {
      const s = localStorage.getItem('redeemedCoupons')
      if (s) setRedeemed(JSON.parse(s))
    } catch (e) {
      setRedeemed({})
    }
  }, [])

  const save = (map: Record<string, boolean>) => {
    setRedeemed(map)
    localStorage.setItem('redeemedCoupons', JSON.stringify(map))
  }

  const handleRedeem = (c: Coupon) => {
    if (redeemed[c.id]) return
    // mark redeemed and optionally reward coins
    const next = { ...redeemed, [c.id]: true }
    save(next)

    if (c.coins > 0) {
      try {
        const cur = Number(localStorage.getItem('coins') || '0')
        localStorage.setItem('coins', String(cur + c.coins))
      } catch (e) {}
    }
  }

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <button onClick={() => router.back()} className="text-slate-400">Back</button>
        <div className="text-lg font-semibold text-slate-200">Coupons</div>
        <div />
      </div>

      <div className="space-y-2">
        {MOCK.map(c => (
          <div key={c.id} className="bg-slate-900 border border-slate-800 rounded-lg p-3 flex items-center justify-between">
            <div>
              <div className="text-sm text-slate-200 font-medium">{c.title}</div>
              <div className="text-xs text-slate-400">Expires: {c.expires}</div>
            </div>
            <div>
              {redeemed[c.id] ? (
                <div className="text-sm text-green-400">Redeemed</div>
              ) : (
                <button onClick={() => handleRedeem(c)} className="px-3 py-1 rounded-md bg-green-500">Redeem</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
