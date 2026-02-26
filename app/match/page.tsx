'use client'

import Link from 'next/link'
import { Clock, MapPin, Users, DollarSign, Share } from 'lucide-react'
import { events, getPlayer, getRSVPCounts, getEventDuration } from '@/lib/mock-data'

export default function MatchDay() {
  // Get the next upcoming match
  const upcomingMatch = events.find(event => event.type === 'match')
  
  if (!upcomingMatch) {
    return (
      <div className="min-h-screen bg-gray-50 px-4 py-6 max-w-md mx-auto">
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Match Day</h1>
          <p className="text-gray-600">No upcoming matches scheduled</p>
        </div>
      </div>
    )
  }

  const rsvpCounts = getRSVPCounts(upcomingMatch.rsvps)
  const confirmedPlayers = upcomingMatch.rsvps.filter(rsvp => rsvp.status === 'yes')
  const duration = getEventDuration(upcomingMatch.time, upcomingMatch.endTime)

  // Mock starting XI (first 11 confirmed players)
  const startingXI = confirmedPlayers.slice(0, 11).map(rsvp => getPlayer(rsvp.playerId)).filter(Boolean)
  const substitutes = confirmedPlayers.slice(11).map(rsvp => getPlayer(rsvp.playerId)).filter(Boolean)

  const handleShare = () => {
    alert('Share match details (UI-only action)')
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6 max-w-md mx-auto">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-1">Match Day</h1>
        <p className="text-emerald-600 font-medium">Next Match</p>
      </div>

      {/* Match Info Card */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 mb-6 shadow-sm">
        <div className="text-center mb-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-1">{upcomingMatch.title}</h2>
          <p className="text-gray-600">{upcomingMatch.date}</p>
        </div>

        <div className="space-y-3 mb-4">
          <div className="flex items-center gap-3 text-gray-700">
            <Clock className="w-5 h-5 text-emerald-600" />
            <div>
              <p className="font-medium">
                {upcomingMatch.time} - {upcomingMatch.endTime}
              </p>
              <p className="text-sm text-gray-500">{duration}</p>
            </div>
          </div>

          {upcomingMatch.meetTime && (
            <div className="flex items-center gap-3 text-gray-700">
              <Users className="w-5 h-5 text-emerald-600" />
              <div>
                <p className="font-medium">Meet at {upcomingMatch.meetTime}</p>
                <p className="text-sm text-gray-500">Team assembly</p>
              </div>
            </div>
          )}

          <div className="flex items-center gap-3 text-gray-700">
            <MapPin className="w-5 h-5 text-emerald-600" />
            <div>
              <p className="font-medium">{upcomingMatch.venue}</p>
              <p className="text-sm text-gray-500">{upcomingMatch.kit}</p>
            </div>
          </div>

          {upcomingMatch.fee && (
            <div className="flex items-center gap-3 text-gray-700">
              <DollarSign className="w-5 h-5 text-emerald-600" />
              <div>
                <p className="font-medium">${upcomingMatch.fee} match fee</p>
                <p className="text-sm text-gray-500">Per player</p>
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-2 mb-4">
          <div className="flex-1 bg-emerald-50 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold text-emerald-600">{rsvpCounts.yes}</p>
            <p className="text-sm text-emerald-700">Going</p>
          </div>
          <div className="flex-1 bg-amber-50 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold text-amber-600">{rsvpCounts.maybe}</p>
            <p className="text-sm text-amber-700">Maybe</p>
          </div>
          <div className="flex-1 bg-red-50 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold text-red-600">{rsvpCounts.no}</p>
            <p className="text-sm text-red-700">Can't go</p>
          </div>
        </div>

        <div className="flex gap-3">
          <Link
            href={`/events/${upcomingMatch.id}`}
            className="flex-1 bg-emerald-600 text-white text-center py-3 rounded-xl font-medium"
          >
            View Details
          </Link>
          <button
            onClick={handleShare}
            className="px-4 py-3 border border-gray-200 rounded-xl"
          >
            <Share className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Starting XI */}
      {startingXI.length > 0 && (
        <div className="bg-white border border-gray-100 rounded-2xl p-6 mb-6 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Starting XI</h3>
          <div className="space-y-2">
            {startingXI.map((player, index) => (
              <div key={player!.id} className="flex items-center gap-3">
                <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <span className="text-sm font-bold text-emerald-600">#{player!.number}</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{player!.name}</p>
                  <p className="text-sm text-gray-500">{player!.position}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Substitutes */}
      {substitutes.length > 0 && (
        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Substitutes</h3>
          <div className="space-y-2">
            {substitutes.map((player) => (
              <div key={player!.id} className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                  <span className="text-sm font-bold text-gray-600">#{player!.number}</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{player!.name}</p>
                  <p className="text-sm text-gray-500">{player!.position}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}