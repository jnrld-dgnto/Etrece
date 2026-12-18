export const weather = {
  city: "Trece Martires City",
  temperature: "29°C",
  conditions: "Partly cloudy",
  humidity: "76%",
  rainChance: "35%",
  windSpeed: "12 km/h",
};

// Fictional, non-working NANPA numbers. Never route demo actions to real responders.
export const demoHotlines = [
  { name: "Ambulance", number: "+1 202 555 0101" },
  { name: "Fire department", number: "+1 202 555 0102" },
  { name: "Police", number: "+1 202 555 0103" },
];

export const sampleRequests = [
  { service: "Birth certificate", reference: "ET-2026-0184", submitted: "Dec 16, 2026", status: "Pending" },
  { service: "Medical assistance", reference: "ET-2026-0158", submitted: "Dec 12, 2026", status: "Processing" },
  { service: "Business permit renewal", reference: "ET-2026-0132", submitted: "Dec 3, 2026", status: "Approved" },
  { service: "Property tax clearance", reference: "ET-2026-0095", submitted: "Nov 24, 2026", status: "Rejected" },
] as const;
