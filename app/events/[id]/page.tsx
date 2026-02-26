"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Share } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import {
  events, players, getPlayer, getRSVPCounts, getPaidCount,
  rsvpStyles, getEventDuration, type RSVPStatus,
} from "@/lib/mock-data";

export default function EventDetail() {
  const { id } = useParams();
  const event = events.find((e) => e.id === id);
  const [myRsvp, setMyRsvp] = useState<RSVPStatus>("pending");

  if (!event) return <div className="p-4 text-center text-gray-500">Event not found</div>;

  const counts = getRSVPCounts(event.rsvps);
  const needed = event.type === "match" ? 11 : 0;
  const isMatch = event.type === "match";
  const paidCount = event.fee ? getPaidCount(event.rsvps) : 0;
  const duration = getEventDuration(event.time, event.endTime);

  const handleShare = () => {
    alert('Share event details (UI-only action)');
  };

  // Group RSVPs by status
  const grouped: Record<RSVPStatus, typeof event.rsvps> = {
    yes: event.rsvps.filter((r) => r.status === "yes"),
    maybe: event.rsvps.filter((r) => r.status === "maybe"),
    no: event.rsvps.filter((r) => r.status === "no"),
    pending: event.rsvps.filter((r) => r.status === "pending"),
  };

  return (
    <div>
      <PageHeader 
        title={event.title} 
        subtitle={event.date} 
        back 
        action={{ 
          label: <Share className="w-5 h-5" />, 
          onClick: handleShare 
        }}
      />

      {/* Your RSVP — Sticky action */}
      <div className="px-4 mt-4">
        <div className="bg-white rounded-2xl border border-gray-100 p-4">
          <p className="text-xs font-semibold text-gray-400 mb-3">YOUR RESPONSE</p>
          <div className="grid grid-cols-3 gap-2">
            {(["yes", "maybe", "no"] as RSVPStatus[]).map((status) => {
              const active = myRsvp === status;
              const labels: Record<string, string> = { yes: "✓ Going", maybe: "? Maybe", no: "✕ Can't go" };
              const colors: Record<string, string> = {
                yes: active ? "border-emerald-500 bg-emerald-50 text-emerald-700" : "",
                maybe: active ? "border-amber-500 bg-amber-50 text-amber-700" : "",
                no: active ? "border-red-400 bg-red-50 text-red-600" : "",
              };
              return (
                <button
                  key={status}
                  onClick={() => setMyRsvp(status)}
                  className={`py-3 rounded-xl text-sm font-semibold border-2 transition-all ${
                    active ? colors[status] : "border-gray-100 bg-white text-gray-500"
                  }`}
                >
                  {labels[status]}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Event Details */}
      <div className="px-4 mt-4">
        <div className="bg-white rounded-2xl border border-gray-100 p-4">
          <div className="grid grid-cols-2 gap-y-3 gap-x-4 text-sm">
            <Detail label="DATE" value={event.date} />
            <Detail label="START TIME" value={event.time} />
            <Detail label="END TIME" value={event.endTime} />
            <Detail label="DURATION" value={duration} />
            {event.meetTime && <Detail label="MEET TIME" value={event.meetTime} />}
            <Detail label="VENUE" value={event.venue} />
            {event.kit && <Detail label="KIT" value={event.kit} />}
            {event.fee && (
              <Detail label={`${event.type === 'match' ? 'MATCH' : 'EVENT'} FEE`} value={`$${event.fee}`} extra={`${paidCount}/${counts.yes} paid`} />
            )}
          </div>

          {/* Description */}
          {event.description && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <p className="text-[10px] font-semibold text-gray-400 mb-2">DESCRIPTION</p>
              <p className="text-sm text-gray-700">{event.description}</p>
            </div>
          )}

          {/* Notes */}
          {event.notes && (
            <div className="mt-3">
              <p className="text-[10px] font-semibold text-gray-400 mb-2">NOTES</p>
              <p className="text-sm text-gray-700">{event.notes}</p>
            </div>
          )}

          {/* Map placeholder */}
          <button className="mt-4 w-full bg-gray-50 rounded-xl h-24 flex items-center justify-center active:bg-gray-100">
            <span className="text-sm text-gray-400">📍 {event.venue} · Tap for directions</span>
          </button>
        </div>
      </div>

      {/* RSVP Summary Bar */}
      <div className="px-4 mt-4">
        <div className="flex items-center gap-2 text-xs font-medium">
          <span className="text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">{counts.yes} going</span>
          {counts.maybe > 0 && <span className="text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full">{counts.maybe} maybe</span>}
          {counts.no > 0 && <span className="text-red-500 bg-red-50 px-2.5 py-1 rounded-full">{counts.no} out</span>}
          {counts.pending > 0 && <span className="text-gray-400 bg-gray-50 px-2.5 py-1 rounded-full">{counts.pending} pending</span>}
        </div>

        {needed > 0 && (
          <div className="mt-2">
            <div className="w-full bg-gray-100 rounded-full h-2">
              <div
                className={`h-2 rounded-full ${counts.yes >= needed ? "bg-emerald-500" : "bg-amber-400"}`}
                style={{ width: `${Math.min((counts.yes / needed) * 100, 100)}%` }}
              />
            </div>
            {counts.yes < needed && (
              <p className="text-xs text-amber-600 font-medium mt-1">Need {needed - counts.yes} more for a full XI</p>
            )}
          </div>
        )}
      </div>

      {/* Attendance List — grouped */}
      <div className="px-4 mt-4 mb-6 space-y-3">
        {(["yes", "maybe", "pending", "no"] as RSVPStatus[]).map((status) => {
          const group = grouped[status];
          if (group.length === 0) return null;
          const style = rsvpStyles[status];
          return (
            <div key={status}>
              <h3 className="text-[10px] font-bold text-gray-400 mb-1.5 px-1 uppercase">
                {style.label} ({group.length})
              </h3>
              <div className="bg-white rounded-xl border border-gray-100 divide-y divide-gray-50">
                {group.map((rsvp) => {
                  const player = getPlayer(rsvp.playerId);
                  if (!player) return null;
                  return (
                    <Link key={rsvp.playerId} href={`/squad/${player.id}`}>
                      <div className="flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50 transition-colors">
                        <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                          <span className="text-[10px] font-bold text-gray-500">{player.number}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-gray-800 truncate">{player.name}</p>
                        </div>
                        <span className="text-[10px] font-bold text-gray-400 bg-gray-50 px-1.5 py-0.5 rounded">
                          {player.position.toUpperCase()}
                        </span>
                        {event.fee && rsvp.status === "yes" && (
                          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                            rsvp.paid ? "text-emerald-600 bg-emerald-50" : "text-red-500 bg-red-50"
                          }`}>
                            {rsvp.paid ? "PAID" : "UNPAID"}
                          </span>
                        )}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Detail({ label, value, extra }: { label: string; value: string; extra?: string }) {
  return (
    <div>
      <p className="text-[10px] font-semibold text-gray-400">{label}</p>
      <p className="font-medium text-gray-900 text-sm mt-0.5">{value}</p>
      {extra && <p className="text-[10px] text-gray-400">{extra}</p>}
    </div>
  );
}
