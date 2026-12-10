// All editable site content lives here.

export const site = {
  name: "AFFAIRS",
  instagram: "https://www.instagram.com/affairs.mt/",
  handle: "@affairs.mt",
  year: "2026",
};

// What the site says right now. When a new night is announced, set `next`
// (and swap the hero button to the ticket link in app/page.tsx if you like).
export const status = {
  season: "Season 01",
  state: "Closed",
  next: "TBA",
  tagline: "Never the same room twice",
  sound: ["House", "Tech", "Grooves"],
  manifesto: {
    lead: "We don't have a home. We have a crowd.",
    body: "AFFAIRS moves. A rooftop one month, a club the next, a takeover after that. New room, new lineup, every time. The only thing that stays is the crowd. You never know where the next one lands, only that you'll want to be there.",
    sign: "Where next? Watch this space.",
  },
  closer: "The next affair is already being planned.",
};

export type AffairEvent = {
  id: string;
  date: string;
  weekday: string;
  title: string;
  venue: string;
  lineup?: string[];
  poster?: string;
};

// The archive. Newest first; add each night here once it has happened.
// Lineups change every night, so they live on each night, not in a roster.
export const archive: AffairEvent[] = [
  {
    id: "kingsway-takeover",
    date: "07.12.26",
    weekday: "Monday",
    title: "Kingsway Takeover — AFFAIRS x Afterlight",
    venue: "Kingsway",
  },
  {
    id: "graffiti",
    date: "28.11.26",
    weekday: "Saturday",
    title: "Winter is back",
    venue: "Graffiti Club, Paceville",
    lineup: ["Sareon", "Jukeboxsimmy", "Faith", "Nik", "Dejii", "Riolo", "Mari Mars"],
    poster: "/img/feed/tickets-qr.webp",
  },
  {
    id: "haunted-rooftop",
    date: "30.10.26",
    weekday: "Thursday",
    title: "Haunted Rooftop",
    venue: "Barracuda Rooftop Lounge, Level 3",
    lineup: ["Jukeboxsimmy", "Sareon", "Faith", "Nik"],
    poster: "/img/feed/haunted-rooftop.webp",
  },
  {
    id: "barracuda-oct",
    date: "02.10.26",
    weekday: "Friday",
    title: "Rooftop session",
    venue: "Barracuda Rooftop Lounge",
    lineup: ["Nik", "Keii", "Faith", "Presko"],
    poster: "/img/feed/barracuda-oct.webp",
  },
];

// Distinct rooms, for the stats line.
export const rooms = [...new Set(archive.map((e) => e.venue.split(",")[0].replace(/ Rooftop Lounge.*/, "")))];
