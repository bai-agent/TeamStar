import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { events, getRSVPCounts, eventTypeStyles } from "@/lib/mock-data";

export default function Events() {
  return (
    <div>
      <PageHeader
        title="Events"
        action={{ label: "+ New", href: "/events/new" }}
      />

      <div className="px-4 mt-4 space-y-3 mb-6">
        {events.map((event) => {
          const style = eventTypeStyles[event.type];
          const counts = getRSVPCounts(event.rsvps);
          const needed = event.type === "match" ? 11 : 0;

          return (
            <Link
              key={event.id}
              href={`/events/${event.id}`}
              className="block bg-white rounded-2xl border border-gray-100 p-4 active:bg-gray-50 transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${style.bg} ${style.text}`}>
                  {style.label}
                </span>
                <span className="text-xs text-gray-400">{event.date}</span>
              </div>

              <p className="font-semibold text-gray-900">{event.title}</p>
              <p className="text-sm text-gray-500 mt-1">{event.time} · {event.venue}</p>
              {event.kit && <p className="text-xs text-gray-400 mt-1">{event.kit}</p>}

              {/* RSVP summary row */}
              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center gap-3 text-xs">
                  <span className="text-emerald-600 font-semibold">{counts.yes} going</span>
                  {counts.maybe > 0 && <span className="text-amber-600">{counts.maybe} maybe</span>}
                  {counts.pending > 0 && <span className="text-gray-400">{counts.pending} pending</span>}
                  {counts.no > 0 && <span className="text-red-400">{counts.no} out</span>}
                </div>

                {needed > 0 && counts.yes < needed && (
                  <span className="text-xs font-medium text-amber-600">
                    Need {needed - counts.yes}
                  </span>
                )}
              </div>

              {/* Progress bar for matches */}
              {needed > 0 && (
                <div className="w-full bg-gray-100 rounded-full h-1.5 mt-2">
                  <div
                    className={`h-1.5 rounded-full ${counts.yes >= needed ? "bg-emerald-500" : "bg-amber-400"}`}
                    style={{ width: `${Math.min((counts.yes / needed) * 100, 100)}%` }}
                  />
                </div>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
