// One colour per login portal, from PayServe's palette (solid tokens, so they hold in every theme).
// Used by the Login menu, the mobile menu and the support sign-in panel.
export const loginTones = {
  resident: "bg-accent text-navy-950", // PayServe orange
  landlord: "bg-navy-800 text-white", // PayServe navy
  manager: "bg-sky text-navy-950", // PayServe sky blue
} as const;
