"use client"

import React from 'react'
import { Ticket, UserCheck, Smartphone, Award, UserPlus, Gift}'lucide-react'

type Row = {
  key: string
  icon: React.ReactNode
  label: string
  badge?: string
}

export function ListRow({ icon, label, badge, onClick }: { icon: React.ReactNode; label: string; badge?: string; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-md hover:bg-slate-800 text-left"
    >
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 flex items-center justify-center bg-slate-800 rounded-md text-slate-300">{icon}</div>
        <div className="text-sm text-slate-200">{label}</div>
      </div>

      {badge ? (
        <div className="text-sm text-green-400 font-semibold">{badge}</div>
      ) : null}
    </button>
  )
}

export default function QuickLinksList({ onItemClick}key: string) => void } = {}) {
  const rows: Row[] = [
    { key: 'coupon', icon: <Ticket className="h-4 w-4" />, label: 'Coupon' },
    { key: 'identity', icon: <UserCheck className="h-4 w-4" />, label: 'Identity Verification', badge: '+100 Coins' },
    { key: 'phone', icon: <Smartphone className="h-4 w-4" />, label: 'Verify Phone Number', badge: '+1000 Coins' },
    { key: 'level', icon: <Award className="h-4 w-4" />, label: 'My Level' },
    { key: 'referral', icon: <UserPlus className="h-4 w-4" />, label: 'Referral Bonus' },
    { key: 'rewards', icon: <Gift className="h-4 w-4" />, label: 'Rewards Hub' }
  ]

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-lg p-2">
      <div className="px-2 py-1 text-sm text-slate-400 font-medium">Quick Links</div>
      <div className="mt-2 flex flex-col divide-y divide-slate-800">
        r.{r