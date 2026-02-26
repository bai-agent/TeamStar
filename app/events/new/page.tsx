"use client";

import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import { players, type EventType } from "@/lib/mock-data";

const eventTypes: { value: EventType; label: string }[] = [
  { value: "match", label: "⚽ Match" },
  { value: "training", label: "🏃 Training" },
  { value: "social", label: "🍻 Social" },
];

export default function NewEvent() {
  const [eventType, setEventType] = useState<EventType>("match");
  const [selectedPlayers, setSelectedPlayers] = useState<number[]>(players.map((m) => m.id));
  const [kit, setKit] = useState<"home" | "away">("home");

  const togglePlayer = (id: number) => {
    setSelectedPlayers((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    setSelectedPlayers(
      selectedPlayers.length === players.length ? [] : players.map((m) => m.id)
    );
  };

  const isMatch = eventType === "match";

  return (
    <div>
      <PageHeader title="New Event" subtitle="Create and notify your squad" back />

      <div className="px-4 mt-4 space-y-5 mb-6">
        {/* Event Type */}
        <div className="grid grid-cols-3 gap-2">
          {eventTypes.map((type) => (
            <button
              key={type.value}
              onClick={() => setEventType(type.value)}
              className={`py-2.5 rounded-xl text-sm font-medium border-2 transition-all ${
                eventType === type.value
                  ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                  : "border-gray-100 bg-white text-gray-600"
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>

        {/* Opponent (match only) */}
        {isMatch && (
          <Field label="OPPONENT">
            <input type="text" placeholder="e.g. Eastside United" className="input-field" />
          </Field>
        )}

        {/* Title (non-match) */}
        {!isMatch && (
          <Field label="TITLE">
            <input type="text" placeholder={eventType === "training" ? "Training Session" : "Team social"} className="input-field" />
          </Field>
        )}

        {/* Date & Time */}
        <div className="grid grid-cols-2 gap-3">
          <Field label="DATE">
            <input type="date" className="input-field" />
          </Field>
          <Field label="START TIME">
            <input type="time" className="input-field" />
          </Field>
        </div>

        {/* End Time */}
        <Field label="END TIME">
          <input type="time" className="input-field" />
        </Field>

        {/* Meet time (match/training) */}
        {(isMatch || eventType === "training") && (
          <Field label="MEET TIME">
            <input type="time" className="input-field" />
          </Field>
        )}

        {/* Venue */}
        <Field label="VENUE">
          <input type="text" placeholder="e.g. Centennial Park Field 3" className="input-field" />
        </Field>

        {/* Kit (match only) */}
        {isMatch && (
          <div className="flex gap-2">
            <button
              onClick={() => setKit("home")}
              className={`flex-1 py-2.5 rounded-xl text-sm font-medium border-2 transition-all ${
                kit === "home" ? "border-emerald-500 bg-emerald-50 text-emerald-700" : "border-gray-100 text-gray-600"
              }`}
            >
              Home Kit
            </button>
            <button
              onClick={() => setKit("away")}
              className={`flex-1 py-2.5 rounded-xl text-sm font-medium border-2 transition-all ${
                kit === "away" ? "border-emerald-500 bg-emerald-50 text-emerald-700" : "border-gray-100 text-gray-600"
              }`}
            >
              Away Kit
            </button>
          </div>
        )}

        {/* Match Fee */}
        {isMatch && (
          <Field label="MATCH FEE">
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
              <input type="number" placeholder="0" className="input-field pl-8" />
            </div>
          </Field>
        )}

        {/* Description */}
        <Field label="DESCRIPTION">
          <textarea 
            className="input-field min-h-[80px] resize-none" 
            placeholder={
              eventType === 'match' 
                ? 'Match details, opponent info, or tactical notes...'
                : eventType === 'training'
                ? 'Training focus, drills, or objectives...'
                : 'Event details, what to expect...'
            }
          />
        </Field>

        {/* Notes */}
        <Field label="NOTES">
          <textarea 
            className="input-field min-h-[60px] resize-none" 
            placeholder="Additional notes, reminders, or special instructions..."
          />
        </Field>

        {/* Player Selection */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-semibold text-gray-500">
              NOTIFY ({selectedPlayers.length}/{players.length})
            </label>
            <button onClick={toggleAll} className="text-xs font-medium text-emerald-600">
              {selectedPlayers.length === players.length ? "Deselect All" : "Select All"}
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 divide-y divide-gray-50">
            {players.map((player) => {
              const selected = selectedPlayers.includes(player.id);
              return (
                <button
                  key={player.id}
                  onClick={() => togglePlayer(player.id)}
                  className="w-full flex items-center gap-3 px-4 py-2.5 active:bg-gray-50"
                >
                  <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${
                    selected ? "bg-emerald-500 border-emerald-500" : "border-gray-300"
                  }`}>
                    {selected && (
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <div className="w-7 h-7 bg-gray-100 rounded-full flex items-center justify-center">
                    <span className="text-[10px] font-bold text-gray-500">{player.number}</span>
                  </div>
                  <span className="flex-1 text-left text-sm text-gray-900">{player.name}</span>
                  <span className="text-[10px] font-bold text-gray-400 bg-gray-50 px-1.5 py-0.5 rounded">
                    {player.position.toUpperCase()}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Submit */}
        <button className="w-full bg-emerald-600 text-white font-semibold py-4 rounded-2xl active:bg-emerald-700 transition-colors">
          Create & Notify {selectedPlayers.length} Players
        </button>
      </div>

      <style jsx global>{`
        .input-field {
          width: 100%;
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 0.75rem;
          padding: 0.75rem 1rem;
          font-size: 0.875rem;
          outline: none;
        }
        .input-field:focus {
          border-color: #10b981;
          box-shadow: 0 0 0 1px #10b981;
        }
      `}</style>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-xs font-semibold text-gray-500 mb-1.5 block">{label}</label>
      {children}
    </div>
  );
}
