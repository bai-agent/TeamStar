'use client'

import { useState, use } from 'react'
import Link from 'next/link'
import { players, type Position, type PlayerRole } from '@/lib/mock-data'

export default function PlayerProfile({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const playerId = parseInt(id, 10)
  const player = players.find(p => p.id === playerId)

  if (!player) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Player not found</p>
      </div>
    )
  }

  return <PlayerProfileContent player={player} />
}

function PlayerProfileContent({ player }: { player: typeof players[0] }) {
  const [currentPlayer, setCurrentPlayer] = useState(player)
  const [showRemoveConfirm, setShowRemoveConfirm] = useState(false)
  const [removed, setRemoved] = useState(false)
  const [paymentRequested, setPaymentRequested] = useState(false)

  const handlePositionChange = (newPosition: Position) => {
    setCurrentPlayer({ ...currentPlayer, position: newPosition })
  }

  const handleRoleChange = (newRole: PlayerRole) => {
    setCurrentPlayer({ ...currentPlayer, role: newRole })
  }

  const handleRemovePlayer = () => {
    setRemoved(true)
    setShowRemoveConfirm(false)
  }

  const handleRequestPayment = () => {
    setPaymentRequested(true)
    setTimeout(() => setPaymentRequested(false), 2000)
  }

  const statusColors = {
    fit: { bg: 'bg-emerald-50', text: 'text-emerald-700', dot: 'bg-emerald-500' },
    injured: { bg: 'bg-red-50', text: 'text-red-700', dot: 'bg-red-500' },
    away: { bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-500' },
  }

  const roleColors = {
    player: { bg: 'bg-gray-50', text: 'text-gray-700' },
    coach: { bg: 'bg-blue-50', text: 'text-blue-700' },
    admin: { bg: 'bg-emerald-50', text: 'text-emerald-700' },
  }

  if (removed) {
    return (
      <div className="min-h-screen bg-gray-50 px-4 py-6 max-w-md mx-auto">
        <Link href="/squad" className="flex items-center gap-2 text-emerald-600 font-medium mb-6">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back to Squad
        </Link>
        <div className="bg-white border border-gray-100 rounded-2xl p-8 text-center">
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🚫</span>
          </div>
          <h2 className="text-lg font-bold text-gray-900 mb-2">{currentPlayer.name} removed</h2>
          <p className="text-gray-500 text-sm">Player has been removed from the squad.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6 max-w-md mx-auto pb-24">
      {/* Back */}
      <Link href="/squad" className="flex items-center gap-2 text-emerald-600 font-medium mb-6">
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Back to Squad
      </Link>

      {/* Player Info Card */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 mb-4">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center">
            <span className="text-xl font-bold text-emerald-600">#{currentPlayer.number}</span>
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{currentPlayer.name}</h2>
            <p className="text-gray-600 font-medium">{currentPlayer.position}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className={`px-3 py-2 rounded-xl flex items-center gap-2 ${statusColors[currentPlayer.status].bg}`}>
            <div className={`w-2 h-2 rounded-full ${statusColors[currentPlayer.status].dot}`} />
            <span className={`text-sm font-medium capitalize ${statusColors[currentPlayer.status].text}`}>
              {currentPlayer.status}
            </span>
          </div>
          <div className={`px-3 py-2 rounded-xl flex items-center gap-2 ${roleColors[currentPlayer.role].bg}`}>
            <span className={`text-sm font-medium capitalize ${roleColors[currentPlayer.role].text}`}>
              {currentPlayer.role}
            </span>
          </div>
        </div>
      </div>

      {/* Admin Actions */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 mb-4">
        <h3 className="text-sm font-bold text-gray-400 mb-4">ADMIN ACTIONS</h3>

        <div className="space-y-4">
          {/* Change Position */}
          <div>
            <label className="text-xs font-semibold text-gray-500 mb-1.5 block">POSITION</label>
            <select
              value={currentPlayer.position}
              onChange={(e) => handlePositionChange(e.target.value as Position)}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-white focus:border-emerald-500 focus:outline-none"
            >
              <option value="Goalkeeper">Goalkeeper</option>
              <option value="Defender">Defender</option>
              <option value="Midfielder">Midfielder</option>
              <option value="Forward">Forward</option>
            </select>
          </div>

          {/* Change Role */}
          <div>
            <label className="text-xs font-semibold text-gray-500 mb-1.5 block">ROLE</label>
            <select
              value={currentPlayer.role}
              onChange={(e) => handleRoleChange(e.target.value as PlayerRole)}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-white focus:border-emerald-500 focus:outline-none"
            >
              <option value="player">Player</option>
              <option value="coach">Coach</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              onClick={handleRequestPayment}
              className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-medium text-sm transition-all ${
                paymentRequested
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'bg-emerald-600 text-white active:bg-emerald-700'
              }`}
            >
              {paymentRequested ? '✓ Sent!' : '💰 Request Payment'}
            </button>
            <button
              onClick={() => setShowRemoveConfirm(true)}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-red-600 text-white rounded-xl font-medium text-sm active:bg-red-700"
            >
              🗑 Remove
            </button>
          </div>
        </div>
      </div>

      {/* Remove Confirmation Modal */}
      {showRemoveConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Remove Player</h3>
            <p className="text-gray-600 mb-6 text-sm">
              Are you sure you want to remove <strong>{currentPlayer.name}</strong> from the squad? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowRemoveConfirm(false)}
                className="flex-1 px-4 py-3 border border-gray-200 text-gray-700 rounded-xl font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleRemovePlayer}
                className="flex-1 px-4 py-3 bg-red-600 text-white rounded-xl font-medium"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}