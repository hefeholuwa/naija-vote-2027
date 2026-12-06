export interface GeopoliticalZone {
  id: string;
  name: string;
  states: string[];
}

export const GEOPOLITICAL_ZONES: GeopoliticalZone[] = [
  {
    id: "nc",
    name: "North-Central",
    states: ["BENUE", "FCT", "KOGI", "KWARA", "NASARAWA", "NIGER", "PLATEAU"],
  },
  {
    id: "ne",
    name: "North-East",
    states: ["ADAMAWA", "BAUCHI", "BORNO", "GOMBE", "TARABA", "YOBE"],
  },
  {
    id: "nw",
    name: "North-West",
    states: [
      "JIGAWA",
      "KADUNA",
      "KANO",
      "KATSINA",
      "KEBBI",
      "SOKOTO",
      "ZAMFARA",
    ],
  },
  {
    id: "se",
    name: "South-East",
    states: ["ABIA", "ANAMBRA", "EBONYI", "ENUGU", "IMO"],
  },
  {
    id: "ss",
    name: "South-South",
    states: [
      "AKWA IBOM",
      "BAYELSA",
      "CROSS RIVER",
      "DELTA",
      "EDO",
      "RIVERS",
    ],
  },
  {
    id: "sw",
    name: "South-West",
    states: ["EKITI", "LAGOS", "OGUN", "ONDO", "OSUN", "OYO"],
  },
];

export interface ElectionMilestone {
  phase: string;
  window: string;
  detail: string;
  status: "active" | "upcoming";
}

export const ELECTION_MILESTONES_2027: ElectionMilestone[] = [
  {
    phase: "CVR & PVC Collection",
    window: "Pre-Election",
    detail: "Continuous Voter Registration, transfers, and physical PVC pickup at LGA INEC offices.",
    status: "active",
  },
  {
    phase: "Party Primaries & Final Lists",
    window: "2026",
    detail: "Party nominations, candidate publication, and official ballot confirmation.",
    status: "active",
  },
  {
    phase: "BVAS & IReV Readiness",
    window: "Late 2026",
    detail: "Mock accreditation exercises and polling unit logistics deployment.",
    status: "upcoming",
  },
  {
    phase: "Presidential & NASS Polls",
    window: "Jan 16, 2027",
    detail: "Accreditation and voting run 8:30 AM to 2:30 PM WAT across all 176,846 units.",
    status: "upcoming",
  },
  {
    phase: "Governorship & Assembly Polls",
    window: "Feb 6, 2027",
    detail: "28 states elect Governors, 36 states elect Houses of Assembly, and FCT holds Area Council polls.",
    status: "upcoming",
  },
];
