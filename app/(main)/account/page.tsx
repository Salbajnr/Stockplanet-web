"use client"

import React, { useEffect, useState } from 'react'
import { Mail, Sun, Headphones } from 'lucide-react'
import BalanceCard from '../../../components/BalanceCard'
import ActionButtons from '../../../components/ActionButtons'
import QuickLinksList from '../../../components/QuickLinksList'
import { useRouter } from 'next/navigation'

function Modal({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-slate-900 rounded-lg p-6 w-full max-w-md">
        <div className="flex justify-end">
          <button onClick={onClose} className="text-slate-400">Close</button>
        </div>
        <div className="mt-2">{children}</div>
      </div>
    </div>
  )
}

export default function MyAccountPage() {
  const [activeTab, setActiveTab] = useState<'trading' | 'investment'>('trading')
  const [showDetails, setShowDetails] = useState(false)
  const [transferType, setTransferType] = useState<'in' | 'out' | null>(null)
  const [quickNavMessage, setQuickNavMessage] = useState<string | null>(null)
  const [coins, setCoins] = useState<number>(0)
  const router = useRouter()

  useEffect(() => {
    try {
      const v = Number(localStorage.getItem('coins') || '0')
      setCoins(v)
    } catch (e) {
      setCoins(0)
    }
  }, [])

  const handleDetails = () => setShowDetails(true)
  const handleCloseDetails = () => setShowDetails(false)

  return (
    <div className="p-4 space-y-4">
      {/* Top bar */}
      <div className="flex items-center justify-between">
        <div className="text-lg font-medium text-slate-200">My Account</div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1 bg-slate-800 rounded-full">
            <div className="text-sm text-yellow-300 font-semibold">{coins}</div>
            <div className="text-xs text-slate-400">Coins</div>
          </div>

          <button aria-label="messages" className="p-2 rounded-md hover:bg-slate-800 text-slate-300"><Mail className="h-5 w-5" /></button>
          <button aria-label="theme" className="p-2 rounded-md hover:bg-slate-800 text-slate-300"><Sun className="h-5 w-5" /></button>
          <button aria-label="support" className="p-2 rounded-md hover:bg-slate-800 text-slate-300"><Headphones className="h-5 w-5" /></button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-slate-900 rounded-lg p-2 flex gap-2">
        <button
          onClick={() => setActiveTab('trading')}
          className={`flex-1 py-2 rounded-md ${activeTab === 'trading' ? 'bg-slate-800 text-white' : 'text-slate-400'}`}
        >
          Trading Account
        </button>

        <button
          onClick={() => setActiveTab('investment')}
          className={`flex-1 py-2 rounded-md ${activeTab === 'investment' ? 'bg-slate-800 text-white' : 'text-slate-400'}`}
        >
          Investment Account
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <BalanceCard amount={0} fxRate={0} onDetails={handleDetails} />

        <div>
          <ActionButtons
            onTransferIn={() => setTransferType('in')}
            onTransferOut={() => setTransferType('out')}
          />
        </div>

        <QuickLinksList onItemClick={(key) => {
          if (key === 'identity') {
            router.push('/account/identity')
            return
          }

          if (key === 'coupon') {
            router.push('/account/coupons')
            return
          }

          if (key === 'rewards') {
            router.push('/account/rewards')
            return
          }

          // placeholder navigation; integrate with flows later
          setQuickNavMessage(`Navigate to ${key}`)
        }} />
      </div>

      {showDetails && (
        <Modal onClose={handleCloseDetails}>
          <h3 className="text-lg font-semibold">Balance Details</h3>
          <p className="text-slate-300 mt-2">Breakdown of balances and holdings will appear here.</p>
        </Modal>
      )}

      {transferType && (
        <Modal onClose={() => setTransferType(null)}>
          <h3 className="text-lg font-semibold">Transfer {transferType === 'in' ? 'In' : 'Out'}</h3>
          <p className="text-slate-300 mt-2">Enter amount to transfer. (Placeholder modal)</p>
          <div className="mt-4">
            <input className="w-full p-2 rounded-md bg-slate-800" placeholder="Amount" />
            <div className="mt-3 flex justify-end">
              <button className="px-4 py-2 rounded-md bg-green-500">Submit</button>
            </div>
          </div>
        </Modal>
      )}

      {quickNavMessage && (
        <div className="fixed left-4 bottom-4 bg-slate-900 border border-slate-800 rounded-md px-4 py-2">
          <div className="text-sm text-slate-200">{quickNavMessage}</div>
          <div className="text-xs text-slate-400">(Quick links navigation placeholder)</div>
          <div className="mt-2 text-right">
            <button onClick={() => setQuickNavMessage(null)} className="text-sm text-green-400">Dismiss</button>
          </div>
        </div>
      )}
    </div>
  )
}
"use client"

import React, { useState } from 'react'
import { Mail, Sun, Headphones } from 'lucide-react'
import BalanceCard from '../../../components/BalanceCard'
import ActionButtons from '../../../components/ActionButtons'
import QuickLinksList from '../../../components/QuickLinksList'
import { useRouter } from 'next/navigation'

function Modal({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-slate-900 rounded-lg p-6 w-full max-w-md">
        <div className="flex justify-end">
          <button onClick={onClose} className="text-slate-400">Close</button>
        </div>
        <div className="mt-2">{children}</div>
      </div>
    </div>
  )
}

export default function MyAccountPage() {
  const [activeTab, setActiveTab] = useState<'trading' | 'investment'>('trading')
  const [showDetails, setShowDetails] = useState(false)
  const [transferType, setTransferType] = useState<'in' | 'out' | null>(null)
  const [quickNavMessage, setQuickNavMessage] = useState<string | null>(null)
  const [coins, setCoins] = useState<number>(0)
  const router = useRouter()

  const handleDetails = () => setShowDetails(true)
  React.useEffect(() => {
    {nst v = Number(localStorage.getItem('coins') || '0')
      tCoins(v)
    } tch (e) {
    setCoins(0)
    }
  },])
  n    >
          Trading Account
        </button>

        <button
          onClick={() => setActiveTab('investment')}
          className={`flex-1 py-2 rounded-md ${activeTab === 'investment' ? 'bg-slate-800 text-white' : 'text-slate-400'}`}
        >nve
    </button>
    <div cl
      <div>
        <ActionButtons
          onTransferIn={() => setTransferType('in')}
            onTransferOut={() => setTransferType('out')}
          />
        </div>

        <QuickLinksList onItemClick={(key) => {
          if (key === 'identity') {
            router.push('/account/identity')
            return
          }

          // placeholder navigation; integrate with flows later
          setQuickNavMessage(`Navigate to ${key}`)
        }} />
      </div>

      {showDetails && (
        <Modal onClose={handleCloseDetails}>
          <h3 className="text-lg font-semibold">Balance Details</h3>
          <p className="text-slate-300 mt-2">Breakdown of balances and holdings will appear here.</p>
        </Modal>
      )}

      {transferType && (
        <Modal onClose={() => setTransferType(null)}>
          <h3 className="text-lg font-semibold">Transfer {transferType === 'in' ? 'In' : 'Out'}</h3>
          <p className="text-slate-300 mt-2">Enter amount to transfer. (Placeholder modal)</p>
          <div className="mt-4">
            <input className="w-full p-2 rounded-md bg-slate-800" placeholder="Amount" />
            <div className="mt-3 flex justify-end">
              <button className="px-4 py-2 rounded-md bg-green-500">Submit</button>
            </div>
          </div>
        </Modal>
      )}

      {quickNavMessage && (
        <div className="fixed left-4 bottom-4 bg-slate-900 border border-slate-800 rounded-md px-4 py-2">
          <div className="text-sm text-slate-200">{quickNavMessage}</div>
          <div className="text-xs text-slate-400">(Quick links navigation placeholder)</div>
          <div className="mt-2 text-right">
            <button onClick={() => setQuickNavMessage(null)} className="text-sm text-green-400">Dismiss</button>
          </div>
        </div>
      )}
    </div>
  )
}
