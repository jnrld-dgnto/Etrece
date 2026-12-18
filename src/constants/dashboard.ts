export const weather = {
  city: "Trece Martires City",
  temperature: "29°C",
  conditions: "Partly cloudy",
  humidity: "76%",
  rainChance: "35%",
  windSpeed: "12 km/h",
} as const;

// Fictional, non-working NANPA numbers. Never route demo actions to real responders.
export const demoHotlines = [
  { name: "Ambulance", number: "+1 202 555 0101" },
  { name: "Fire department", number: "+1 202 555 0102" },
  { name: "Police", number: "+1 202 555 0103" },
] as const;

export const sampleRequests = [
  { service: "Birth certificate", reference: "ET-2026-0184", submitted: "2026-12-16", status: "Pending" },
  { service: "Medical assistance", reference: "ET-2026-0158", submitted: "2026-12-12", status: "Processing" },
  { service: "Business permit renewal", reference: "ET-2026-0132", submitted: "2026-12-03", status: "Approved" },
  { service: "Property tax clearance", reference: "ET-2026-0095", submitted: "2026-11-24", status: "Rejected" },
] as const;
