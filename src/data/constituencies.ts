export interface BallotRace {
  office: string;
  scope: string;
  note: string;
  active: boolean;
}

export interface ConstituencyBallot {
  stateName: string;
  lgaName?: string;
  isFct: boolean;
  isOffCycleGov: boolean;
  senatorialSeats: string;
  jan16Races: BallotRace[];
  feb6Races: BallotRace[];
}

// States with off-cycle governorship elections (not held on Feb 6, 2027)
const OFF_CYCLE_GOV_STATES = new Set([
  "ANAMBRA",
  "BAYELSA",
  "EDO",
  "EKITI",
  "IMO",
  "KOGI",
  "ONDO",
  "OSUN",
]);

export function getBallotForLocation(
  stateName: string,
  lgaName?: string,
): ConstituencyBallot {
  const normalizedState = stateName.trim().toUpperCase();
  const isFct = normalizedState === "FCT" || normalizedState === "ABUJA";
  const isOffCycleGov = OFF_CYCLE_GOV_STATES.has(normalizedState);

  const lgaLabel = lgaName ? `${lgaName} LGA` : `${normalizedState} State`;

  const jan16Races: BallotRace[] = [
    {
      office: "Presidential Ballot",
      scope: "Federal Republic of Nigeria",
      note: "1 ballot paper · National constituency",
      active: true,
    },
    {
      office: "Senatorial Ballot",
      scope: isFct
        ? "FCT Senatorial District (1 Seat)"
        : `${normalizedState} Senatorial District`,
      note: isFct
        ? "FCT elects 1 Senator"
        : "Each state is divided into 3 Senatorial Districts",
      active: true,
    },
    {
      office: "House of Representatives",
      scope: `Federal Constituency covering ${lgaLabel}`,
      note: "1 Green-band ballot · 360 seats nationwide",
      active: true,
    },
  ];

  const feb6Races: BallotRace[] = isFct
    ? [
        {
          office: "FCT Area Council Elections",
          scope: `${lgaLabel} Chairmanship & Councillorship`,
          note: "FCT has no Governorship or State House of Assembly",
          active: true,
        },
      ]
    : [
        {
          office: "Governorship Ballot",
          scope: `${normalizedState} State`,
          note: isOffCycleGov
            ? "Off-cycle state — no governorship vote on Feb 6, 2027"
            : "Statewide executive ballot",
          active: !isOffCycleGov,
        },
        {
          office: "State House of Assembly",
          scope: `State Constituency covering ${lgaLabel}`,
          note: "State legislative ballot for your local constituency",
          active: true,
        },
      ];

  return {
    stateName: normalizedState,
    lgaName,
    isFct,
    isOffCycleGov,
    senatorialSeats: isFct ? "1 Senatorial District" : "3 Senatorial Districts",
    jan16Races,
    feb6Races,
  };
}
