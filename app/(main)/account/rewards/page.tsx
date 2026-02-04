"use client"

import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

function Progress({ pct }: { pct: number }) {
  return (
    <div className="w-full bg-slate-800 rounded-md h-3">
      <div className="bg-green-500 h-3 rounded-md" style={{ width: `${Math.min(100, Math.max(0, pct))}%` }} />
    </div>
  )
}

export default function RewardsPage() {
  const router = useRouter()
  const [coins, setCoins] = useState<number>(0)
  const [identityDone, setIdentityDone] = useState(false)
  const [phoneDone, setPhoneDone] = useState(false)
  const [referrals, setReferrals] = useState<number>(0)

  useEffect(() => {
    try {
      setCoins(Number(localStorage.getItem('coins') || '0'))
      setIdentityDone(localStorage.getItem('identityVerified') === 'true')
      setPhoneDone(localStorage.getItem('phoneVerified') === 'true')
      setReferrals(Number(localStorage.getItem('referrals') || '0'))
    } catch (e) {
      setCoins(0)
    }
  }, [])

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <button onClick={() => router.back()} className="text-slate-400">Back</button>
        <div className="text-lg font-semibold text-slate-200">Rewards Hub</div>
        <div />
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-lg p-4">
        <div className="text-sm text-slate-400">Total Coins</div>
        <div className="text-2xl font-semibold text-yellow-300 mt-2">{coins}</div>
      </div>

      <div className="space-y-3">
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-slate-200 font-medium">Identity Verification</div>
              <div className="text-xs text-slate-400">Earned: 100 Coins</div>
            </div>
            <div className="w-1/3 text-right">{identityDone ? 'Completed' : 'Incomplete'}</div>
          </div>
          <div className="mt-2"><Progress pct={identityDone ? 100 : 30} /></div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-slate-200 font-medium">Phone Verification</div>
              <div className="text-xs text-slate-400">Earned: 50 Coins</div>
            </div>
            <div className="w-1/3 text-right">{phoneDone ? 'Completed' : 'Incomplete'}</div>
          </div>
          <div className="mt-2"><Progress pct={phoneDone ? 100 : 20} /></div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-slate-200 font-medium">Referrals</div>
              <div className="text-xs text-slate-400">Earned per referral: 50 Coins</div>
            </div>
            <div className="w-1/3 text-right">{referrals} referrals</div>
          </div>
          <div className="mt-2"><Progress pct={Math.min(100, referrals * 20)} /></div>
        </div>
      </div>
    </div>
  )
}
