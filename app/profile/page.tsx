import PageHeader from "@/components/PageHeader";
import { team, players } from "@/lib/mock-data";

// Current user = Bailey Wright
const me = players.find((p) => p.id === 11)!;

const menuItems = [
  { label: "Edit Profile", icon: "✏️" },
  { label: "Notifications", icon: "🔔" },
  { label: "Payment Methods", icon: "💳" },
  { section: true, label: "ADMIN" },
  { label: "Team Settings", icon: "⚙️" },
  { label: "Manage Squad", icon: "👥" },
  { label: "Payment History", icon: "📄" },
  { label: "Season Settings", icon: "📅" },
  { section: true, label: "" },
  { label: "Help & Support", icon: "❓" },
  { label: "Sign Out", icon: "👋", danger: true },
];

export default function Profile() {
  return (
    <div>
      <PageHeader title="Profile" />

      {/* Profile Card */}
      <div className="px-4 mt-4">
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center">
              <span className="text-xl font-bold text-emerald-600">{me.initials}</span>
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">{me.name}</h2>
              <p className="text-sm text-gray-500">{me.position} · #{me.number}</p>
              <div className="flex items-center gap-1 mt-1.5">
                <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">CAPTAIN</span>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">ADMIN</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Team Info */}
      <div className="px-4 mt-3">
        <div className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-50 rounded-full flex items-center justify-center text-lg">⚽</div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-gray-900">{team.name}</p>
            <p className="text-xs text-gray-400">{team.league}</p>
          </div>
          <span className="text-xs text-gray-400">{players.length} players</span>
        </div>
      </div>

      {/* Menu */}
      <div className="px-4 mt-4 mb-6">
        <div className="bg-white rounded-2xl border border-gray-100 divide-y divide-gray-50">
          {menuItems.map((item, i) => {
            if (item.section) {
              return item.label ? (
                <div key={i} className="px-4 pt-3 pb-1.5">
                  <p className="text-[10px] font-bold text-gray-400">{item.label}</p>
                </div>
              ) : <div key={i} className="h-2 bg-gray-50" />;
            }
            return (
              <button
                key={i}
                className="w-full flex items-center gap-3 px-4 py-3 active:bg-gray-50 text-left"
              >
                <span className="text-base w-5 text-center">{item.icon}</span>
                <span className={`text-sm font-medium flex-1 ${item.danger ? "text-red-500" : "text-gray-700"}`}>
                  {item.label}
                </span>
                <svg className="w-4 h-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
