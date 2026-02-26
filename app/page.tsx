import Link from "next/link";
import { team, events, players, getRSVPCounts, eventTypeStyles } from "@/lib/mock-data";

export default function Home() {
  const nextMatch = events.find((e) => e.type === "match");
  const upcomingEvents = events.slice(0, 3);
  const fitCount = players.filter((p) => p.status === "fit").length;

  return (
    <div>
      {/* Team Header */}
      <div className="bg-emerald-600 text-white px-4 pt-6 pb-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-white/20 rounded-full flex items-center justify-center text-lg font-bold">⚽</div>
            <div>
              <h1 className="text-lg font-bold">{team.name}</h1>
              <p className="text-emerald-100 text-sm">{team.league}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-emerald-100 text-xs">{players.length} players</p>
            <p className="text-emerald-100 text-xs">{fitCount} available</p>
          </div>
        </div>
      </div>

      {/* Next Match — Primary Card */}
      {nextMatch && (() => {
        const counts = getRSVPCounts(nextMatch.rsvps);
        const needed = 11;
        const short = needed - counts.yes;
        return (
          <div className="px-4 -mt-3">
            <Link href={`/events/${nextMatch.id}`} className="block bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">NEXT MATCH</span>
                <span className="text-xs text-gray-400">{nextMatch.date}</span>
              </div>
              <p className="font-bold text-gray-900 text-lg">{nextMatch.title}</p>
              <p className="text-sm text-gray-500 mt-0.5">{nextMatch.time} · {nextMatch.venue}</p>
              {nextMatch.kit && <p className="text-xs text-gray-400 mt-1">{nextMatch.kit}</p>}

              {/* RSVP Summary */}
              <div className="mt-3 flex items-center gap-4 text-xs">
                <span className="text-emerald-600 font-semibold">{counts.yes} going</span>
                {counts.maybe > 0 && <span className="text-amber-600">{counts.maybe} maybe</span>}
                {counts.pending > 0 && <span className="text-gray-400">{counts.pending} pending</span>}
              </div>

              {/* Progress bar */}
              <div className="mt-2">
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${counts.yes >= needed ? "bg-emerald-500" : "bg-amber-400"}`}
                    style={{ width: `${Math.min((counts.yes / needed) * 100, 100)}%` }}
                  />
                </div>
                {short > 0 && (
                  <p className="text-xs text-amber-600 font-medium mt-1">Need {short} more players</p>
                )}
              </div>
            </Link>
          </div>
        );
      })()}

      {/* Upcoming Events */}
      <div className="px-4 mt-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-gray-500">COMING UP</h2>
          <Link href="/events" className="text-xs font-medium text-emerald-600">See all</Link>
        </div>
        <div className="space-y-2">
          {upcomingEvents.slice(1).map((event) => {
            const style = eventTypeStyles[event.type];
            const counts = getRSVPCounts(event.rsvps);
            return (
              <Link
                key={event.id}
                href={`/events/${event.id}`}
                className="flex items-center gap-3 bg-white rounded-xl border border-gray-100 p-3 active:bg-gray-50"
              >
                <div className={`w-10 h-10 ${style.bg} rounded-lg flex items-center justify-center`}>
                  <span className={`text-[10px] font-bold ${style.text}`}>{style.label.slice(0, 3)}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{event.title}</p>
                  <p className="text-xs text-gray-400">{event.date} · {event.time}</p>
                </div>
                <span className="text-xs text-emerald-600 font-medium">{counts.yes} going</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-4 mt-5 mb-6">
        <div className="grid grid-cols-2 gap-3">
          <Link href="/events/new" className="bg-emerald-600 text-white rounded-2xl p-4 flex items-center gap-3 active:bg-emerald-700">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            <span className="text-sm font-semibold">New Event</span>
          </Link>
          <Link href="/squad" className="bg-white border border-gray-200 text-gray-700 rounded-2xl p-4 flex items-center gap-3 active:bg-gray-50">
            <svg className="w-6 h-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
            </svg>
            <span className="text-sm font-semibold">Squad</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
