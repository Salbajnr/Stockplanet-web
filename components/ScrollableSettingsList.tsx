"use client"

import React from 'react'
import { ListRow } from './QuickLinksList'
import { Ticket, UserCheck, Smartphone, Award, UserPlus, Gift, Monitor, MessageCircle, MessageSquare, Settings } from 'lucide-react'

export default function ScrollableSettingsList() {
  const rows = [
    { key: 'coupon', icon: <Ticket className="h-4 w-4" />, label: 'Coupon' },
    { key: 'identity', icon: <UserCheck className="h-4 w-4" />, label: 'Identity Verification', badge: '+100 Coins' },
    { key: 'phone', icon: <Smartphone className="h-4 w-4" />, label: 'Verify Phone Number', badge: '+1000 Coins' },
    { key: 'level', icon: <Award className="h-4 w-4" />, label: 'My Level' },
    { key: 'referral', icon: <UserPlus className="h-4 w-4" />, label: 'Referral Bonus' },
    { key: 'rewards', icon: <Gift className="h-4 w-4" />, label: 'Rewards Hub' },
    { key: 'mt', icon: <Monitor className="h-4 w-4" />, label: 'MT4/MT5 Trading' },
    { key: 'livechat', icon: <MessageCircle className="h-4 w-4" />, label: 'Live Chat' },
    { key: 'feedback', icon: <MessageSquare className="h-4 w-4" />, label: 'Feedback' },
    { key: 'settings', icon: <Settings className="h-4 w-4" />, label: 'Settings' }
  ]

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-lg p-2 h-96 overflow-y-auto">
      <div className="px-2 py-1 text-sm text-slate-400 font-medium">Account & Settings</div>
      <div className="mt-2 flex flex-col divide-y divide-slate-800">
        {rows.map(r => (
          <div key={r.key} className="px-1">
            <ListRow
              icon={r.icon}
              label={r.label}
              badge={r.badge}
              onClick={() => console.log('navigate', r.key)}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
