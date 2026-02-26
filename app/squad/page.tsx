'use client';

import Link from "next/link";
import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import FormationBuilder from "@/components/FormationBuilder";
import { players, getPlayersByPosition } from "@/lib/mock-data";

const statusStyles = {
  fit: { dot: "bg-emerald-400", label: "Fit" },
  injured: { dot: "bg-red-400", label: "Injured" },
  away: { dot: "bg-amber-400", label: "Away" },
};

const roleStyles = {
  coach: { bg: "bg-blue-50", text: "text-blue-700", label: "Coach" },
  admin: { bg: "bg-emerald-50", text: "text-emerald-700", label: "Admin" },
};

export default function Squad() {
  const [activeTab, setActiveTab] = useState<'list' | 'formation'>('list');
  const playersByPosition = getPlayersByPosition();
  const fitCount = players.filter((p) => p.status === "fit").length;

  const positionGroups = [
    { key: 'goalkeepers', label: 'Goalkeepers', players: playersByPosition.goalkeepers },
    { key: 'defenders', label: 'Defenders', players: playersByPosition.defenders },
    { key: 'midfielders', label: 'Midfielders', players: playersByPosition.midfielders },
    { key: 'forwards', label: 'Forwards', players: playersByPosition.forwards },
  ];

  return (
    <div>
      <PageHeader
        title="Squad"
        subtitle={`${players.length} players · ${fitCount} available`}
        action={{ label: "+ Invite" }}
      />

      {/* Tab Toggle */}
      <div className="px-4 mt-4 mb-6">
        <div className="flex bg-gray-100 rounded-xl p-1">
          <button
            onClick={() => setActiveTab('list')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg font-medium transition-colors ${
              activeTab === 'list'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500'
            }`}
          >
            <span>📋</span>
            <span>Squad List</span>
          </button>
          <button
            onClick={() => setActiveTab('formation')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg font-medium transition-colors ${
              activeTab === 'formation'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500'
            }`}
          >
            <span>⚽</span>
            <span>Formation</span>
          </button>
        </div>
      </div>

      {activeTab === 'list' ? (
        <div className="px-4 space-y-4 mb-6">
        {positionGroups.map((group) => {
          if (!group.players || group.players.length === 0) return null;
          return (
            <div key={group.key}>
              <h3 className="text-[10px] font-bold text-gray-400 mb-1.5 px-1">{group.label.toUpperCase()}</h3>
              <div className="bg-white rounded-2xl border border-gray-100 divide-y divide-gray-50">
                {group.players.map((player) => {
                  const status = statusStyles[player.status];
                  return (
                    <Link key={player.id} href={`/squad/${player.id}`}>
                      <div className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors">
                        <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center relative">
                          <span className="text-sm font-bold text-gray-600">{player.number}</span>
                          <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 ${status.dot} rounded-full border-2 border-white`} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-medium text-gray-900">{player.name}</p>
                            {player.role !== 'player' && (
                              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${roleStyles[player.role].bg} ${roleStyles[player.role].text}`}>
                                {roleStyles[player.role].label.toUpperCase()}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-gray-400">{status.label}</p>
                        </div>
                        <span className="text-[10px] font-bold text-gray-400 bg-gray-50 px-2 py-1 rounded-full">
                          {player.position.toUpperCase()}
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
        </div>
      ) : (
        <FormationBuilder />
      )}
    </div>
  );
}
