export type CandidateOffice =
  | "Presidential"
  | "Governorship"
  | "Senate"
  | "House of Reps"
  | "State Assembly";

export interface Candidate2027 {
  id: string;
  partyAcronym: string;
  office: CandidateOffice;
  state: string;
  constituency: string;
  name: string;
  runningMate?: string;
  status: "Confirmed" | "Provisional";
}

export const CANDIDATE_OFFICES: CandidateOffice[] = [
  "Presidential",
  "Governorship",
  "Senate",
  "House of Reps",
  "State Assembly",
];

// Official 2027 candidate nominations will populate here once published by INEC.
export const CANDIDATES_2027: Candidate2027[] = [];

export function getCandidatesForParty(acronym: string): Candidate2027[] {
  const upper = acronym.trim().toUpperCase();
  return CANDIDATES_2027.filter((c) => c.partyAcronym.toUpperCase() === upper);
}
