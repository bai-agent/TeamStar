// Centralised mock data — single source of truth

export type PlayerStatus = "fit" | "injured" | "away";
export type RSVPStatus = "yes" | "no" | "maybe" | "pending";
export type EventType = "match" | "training" | "social";
export type PlayerRole = "player" | "coach" | "admin";
export type Position = "Goalkeeper" | "Defender" | "Midfielder" | "Forward";

export interface Player {
  id: number;
  name: string;
  initials: string;
  position: Position;
  number: number;
  status: PlayerStatus;
  role: PlayerRole;
}

export interface EventRSVP {
  playerId: number;
  status: RSVPStatus;
  paid?: boolean;
}

export interface TeamEvent {
  id: string;
  type: EventType;
  title: string;
  date: string;
  time: string;
  endTime: string;
  meetTime?: string;
  venue: string;
  kit?: string;
  fee?: number;
  description?: string;
  notes?: string;
  rsvps: EventRSVP[];
}

export const team = {
  name: "Northside FC",
  league: "Sunday League — Division 2",
  homeKit: "Green",
  awayKit: "White",
};

export const players: Player[] = [
  { id: 1, name: "Jake Morrison", initials: "JM", position: "Goalkeeper", number: 1, status: "fit", role: "player" },
  { id: 2, name: "Liam Chen", initials: "LC", position: "Defender", number: 4, status: "fit", role: "player" },
  { id: 3, name: "Marcus Webb", initials: "MW", position: "Defender", number: 5, status: "injured", role: "player" },
  { id: 4, name: "Ryan O'Brien", initials: "RO", position: "Defender", number: 3, status: "fit", role: "player" },
  { id: 5, name: "Tom Nguyen", initials: "TN", position: "Defender", number: 2, status: "fit", role: "player" },
  { id: 6, name: "Dan Foster", initials: "DF", position: "Midfielder", number: 8, status: "fit", role: "player" },
  { id: 7, name: "Alex Park", initials: "AP", position: "Midfielder", number: 6, status: "away", role: "player" },
  { id: 8, name: "Sam Wright", initials: "SW", position: "Midfielder", number: 10, status: "fit", role: "player" },
  { id: 9, name: "Chris Bell", initials: "CB", position: "Midfielder", number: 11, status: "fit", role: "player" },
  { id: 10, name: "Oscar Lima", initials: "OL", position: "Midfielder", number: 7, status: "fit", role: "player" },
  { id: 11, name: "Bailey Wright", initials: "BW", position: "Forward", number: 9, status: "fit", role: "admin" },
  { id: 12, name: "Noah Kim", initials: "NK", position: "Defender", number: 14, status: "fit", role: "player" },
  { id: 13, name: "Ethan Jones", initials: "EJ", position: "Midfielder", number: 16, status: "fit", role: "player" },
  { id: 14, name: "Will Cooper", initials: "WC", position: "Forward", number: 17, status: "fit", role: "player" },
];

export const events: TeamEvent[] = [
  {
    id: "1",
    type: "match",
    title: "vs Eastside United",
    date: "Thu 27 Feb",
    time: "7:00 PM",
    endTime: "8:30 PM",
    meetTime: "6:30 PM",
    venue: "Centennial Park Field 3",
    kit: "Home (Green)",
    fee: 15,
    description: "Important mid-season clash against Eastside. They're sitting 3rd on the table, so we need a strong performance.",
    notes: "Bring extra water bottles as it's forecast to be warm. Post-match drinks at The Courthouse if we win!",
    rsvps: [
      { playerId: 1, status: "yes", paid: true },
      { playerId: 2, status: "yes", paid: true },
      { playerId: 4, status: "yes", paid: false },
      { playerId: 5, status: "yes", paid: true },
      { playerId: 6, status: "yes", paid: true },
      { playerId: 8, status: "yes", paid: false },
      { playerId: 9, status: "yes", paid: true },
      { playerId: 11, status: "yes", paid: true },
      { playerId: 10, status: "maybe" },
      { playerId: 12, status: "maybe" },
      { playerId: 3, status: "no" },
      { playerId: 7, status: "no" },
      { playerId: 13, status: "pending" },
      { playerId: 14, status: "pending" },
    ],
  },
  {
    id: "2",
    type: "training",
    title: "Training Session",
    date: "Tue 25 Feb",
    time: "6:30 PM",
    endTime: "8:00 PM",
    venue: "Moore Park West",
    description: "Focus on set pieces and defensive shape. We've been conceding too many goals from corners.",
    notes: "Training bibs will be provided. Please arrive 10 minutes early for warm-up.",
    rsvps: [
      { playerId: 1, status: "yes" },
      { playerId: 2, status: "yes" },
      { playerId: 4, status: "yes" },
      { playerId: 5, status: "yes" },
      { playerId: 6, status: "yes" },
      { playerId: 8, status: "yes" },
      { playerId: 9, status: "yes" },
      { playerId: 10, status: "yes" },
      { playerId: 11, status: "yes" },
      { playerId: 12, status: "yes" },
      { playerId: 13, status: "yes" },
      { playerId: 14, status: "yes" },
    ],
  },
  {
    id: "3",
    type: "match",
    title: "vs Harbour City FC",
    date: "Sun 2 Mar",
    time: "3:00 PM",
    endTime: "4:30 PM",
    meetTime: "2:15 PM",
    venue: "Trumper Park Oval",
    kit: "Away (White)",
    fee: 15,
    description: "Away fixture against Harbour City. They have a strong home record, so we'll need to be at our best.",
    notes: "Parking is limited at the venue. Consider carpooling or public transport.",
    rsvps: [
      { playerId: 1, status: "yes" },
      { playerId: 2, status: "yes" },
      { playerId: 6, status: "yes" },
      { playerId: 11, status: "yes" },
      { playerId: 8, status: "yes" },
      { playerId: 13, status: "pending" },
      { playerId: 14, status: "pending" },
      { playerId: 3, status: "pending" },
      { playerId: 4, status: "pending" },
      { playerId: 5, status: "pending" },
      { playerId: 7, status: "pending" },
      { playerId: 9, status: "pending" },
      { playerId: 10, status: "pending" },
      { playerId: 12, status: "pending" },
    ],
  },
  {
    id: "4",
    type: "social",
    title: "End of Month Beers 🍻",
    date: "Fri 28 Feb",
    time: "6:00 PM",
    endTime: "9:00 PM",
    venue: "The Local Taphouse, Surry Hills",
    description: "Monthly team social to catch up and celebrate recent wins. All partners and friends welcome!",
    notes: "Happy hour prices until 7 PM. Let's get a good turnout for team bonding!",
    rsvps: [
      { playerId: 11, status: "yes" },
      { playerId: 6, status: "yes" },
      { playerId: 8, status: "yes" },
      { playerId: 1, status: "yes" },
      { playerId: 2, status: "yes" },
      { playerId: 4, status: "yes" },
      { playerId: 5, status: "yes" },
      { playerId: 9, status: "yes" },
      { playerId: 10, status: "yes" },
      { playerId: 12, status: "maybe" },
      { playerId: 13, status: "maybe" },
      { playerId: 14, status: "yes" },
    ],
  },
];

// Helpers
export function getPlayer(id: number) {
  return players.find((p) => p.id === id);
}

export function getRSVPCounts(rsvps: EventRSVP[]) {
  return {
    yes: rsvps.filter((r) => r.status === "yes").length,
    no: rsvps.filter((r) => r.status === "no").length,
    maybe: rsvps.filter((r) => r.status === "maybe").length,
    pending: rsvps.filter((r) => r.status === "pending").length,
    total: rsvps.length,
  };
}

export function getPaidCount(rsvps: EventRSVP[]) {
  return rsvps.filter((r) => r.paid).length;
}

export function getEventDuration(startTime: string, endTime: string): string {
  // Simple parsing assuming times are in format "H:MM AM/PM"
  const parseTime = (time: string): number => {
    const [timeStr, period] = time.split(' ');
    const [hours, minutes] = timeStr.split(':').map(Number);
    let hour24 = hours;
    
    if (period === 'PM' && hours !== 12) {
      hour24 += 12;
    } else if (period === 'AM' && hours === 12) {
      hour24 = 0;
    }
    
    return hour24 * 60 + minutes; // return total minutes
  };

  const startMinutes = parseTime(startTime);
  const endMinutes = parseTime(endTime);
  const durationMinutes = endMinutes - startMinutes;
  
  if (durationMinutes === 60) {
    return "1 hour";
  } else if (durationMinutes < 60) {
    return `${durationMinutes} minutes`;
  } else {
    const hours = Math.floor(durationMinutes / 60);
    const minutes = durationMinutes % 60;
    if (minutes === 0) {
      return `${hours} ${hours === 1 ? 'hour' : 'hours'}`;
    } else if (minutes === 30) {
      return `${hours}.5 hours`;
    } else {
      return `${hours} ${hours === 1 ? 'hour' : 'hours'} ${minutes} minutes`;
    }
  }
}

export function getPlayersByPosition() {
  return {
    goalkeepers: players.filter((p) => p.position === "Goalkeeper"),
    defenders: players.filter((p) => p.position === "Defender"),
    midfielders: players.filter((p) => p.position === "Midfielder"),
    forwards: players.filter((p) => p.position === "Forward"),
  };
}

export const eventTypeStyles: Record<EventType, { bg: string; text: string; label: string }> = {
  match: { bg: "bg-emerald-50", text: "text-emerald-700", label: "MATCH" },
  training: { bg: "bg-blue-50", text: "text-blue-700", label: "TRAINING" },
  social: { bg: "bg-purple-50", text: "text-purple-700", label: "SOCIAL" },
};

export const rsvpStyles: Record<RSVPStatus, { color: string; label: string; bg: string }> = {
  yes: { color: "text-emerald-600", label: "Going", bg: "bg-emerald-50" },
  maybe: { color: "text-amber-600", label: "Maybe", bg: "bg-amber-50" },
  no: { color: "text-red-500", label: "Can't go", bg: "bg-red-50" },
  pending: { color: "text-gray-400", label: "No reply", bg: "bg-gray-50" },
};
