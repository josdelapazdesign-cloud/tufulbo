export const NAV_LINKS = [
  { href: "/games", label: "Pickup Games" },
  { href: "/predictions", label: "Predictions" },
  { href: "/marketplace", label: "Marketplace" },
  { href: "/clips", label: "Clips" },
  { href: "/chat", label: "Chat" },
  { href: "/tickets", label: "Win Tickets" },
] as const;

/** Short labels for the app rail and the phone tab bar. */
export const APP_NAV = [
  { href: "/", label: "Home" },
  { href: "/games", label: "Games" },
  { href: "/predictions", label: "Picks" },
  { href: "/marketplace", label: "Gear" },
  { href: "/clips", label: "Clips" },
  { href: "/chat", label: "Chat" },
  { href: "/tickets", label: "Tickets" },
] as const;

/** Five primary tabs. Gear and Tickets stay in the rail and the account menu. */
export const TAB_HREFS = ["/", "/games", "/predictions", "/clips", "/chat"] as const;

export const NEW_GAME_HREF = "/games/new";
