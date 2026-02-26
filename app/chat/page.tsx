import PageHeader from "@/components/PageHeader";
import { events } from "@/lib/mock-data";

const conversations = [
  {
    id: "team",
    name: "Team Chat",
    icon: "💬",
    lastMessage: "Dan: Who's bringing the balls Thursday?",
    time: "2m",
    unread: 3,
    pinned: true,
  },
  ...events
    .filter((e) => e.type === "match")
    .map((e) => ({
      id: `event-${e.id}`,
      name: `${e.title} — ${e.date}`,
      icon: "⚽",
      lastMessage: e.id === "1" ? "Coach: Remember both kits lads" : "No messages yet",
      time: e.id === "1" ? "15m" : "",
      unread: e.id === "1" ? 1 : 0,
      pinned: false,
    })),
  {
    id: "admin",
    name: "Admin",
    icon: "🔒",
    lastMessage: "Bailey: Pitch booked for next 4 weeks",
    time: "1h",
    unread: 0,
    pinned: false,
  },
];

export default function Chat() {
  return (
    <div>
      <PageHeader title="Chat" />

      <div className="px-4 mt-4 mb-6">
        <div className="bg-white rounded-2xl border border-gray-100 divide-y divide-gray-50">
          {conversations.map((chat) => (
            <button
              key={chat.id}
              className="w-full flex items-center gap-3 px-4 py-3.5 active:bg-gray-50 text-left"
            >
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-base shrink-0">
                {chat.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-gray-900 truncate">
                    {chat.pinned && "📌 "}{chat.name}
                  </p>
                  {chat.time && <span className="text-[10px] text-gray-400 ml-2 shrink-0">{chat.time}</span>}
                </div>
                <p className="text-xs text-gray-500 truncate mt-0.5">{chat.lastMessage}</p>
              </div>
              {chat.unread > 0 && (
                <div className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-[10px] font-bold text-white">{chat.unread}</span>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
