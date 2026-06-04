// ── Portfolio — all accounts managed by this AD
export type RiskLevel = "low" | "medium" | "high";

export interface AccountSummary {
  id: string;
  name: string;
  type: string;
  region: string;
  membersOnTen: number;
  totalClients: number;
  nps: number;
  npsChange: number;
  activeRate: number;
  activeRateChange: number;
  renewalDate: string;
  renewalQuartersLeft: number;
  sponsor: string;
  sponsorTitle: string;
  lastQBR: string;
  risk: RiskLevel;
  riskReason: string;
  hasFullData: boolean;
}

export const ACCOUNTS: AccountSummary[] = [
  {
    id: "meridian",
    name: "Meridian Private",
    type: "UK Private Bank",
    region: "United Kingdom",
    membersOnTen: 6200,
    totalClients: 18000,
    nps: 71,
    npsChange: +3,
    activeRate: 45.8,
    activeRateChange: +4.8,
    renewalDate: "Q1 2027",
    renewalQuartersLeft: 2,
    sponsor: "Sarah Mensah",
    sponsorTitle: "Head of Premium Banking",
    lastQBR: "Q2 2026",
    risk: "medium",
    riskReason: "Top-decile engagement down 6% — highest-value cohort needs re-engagement before Q1 renewal",
    hasFullData: true,
  },
  {
    id: "rbc",
    name: "RBC Wealth Management",
    type: "Canadian Private Bank",
    region: "Canada / UK",
    membersOnTen: 4100,
    totalClients: 12000,
    nps: 68,
    npsChange: +1,
    activeRate: 51.2,
    activeRateChange: +2.1,
    renewalDate: "Q3 2027",
    renewalQuartersLeft: 4,
    sponsor: "James Okafor",
    sponsorTitle: "VP Client Experience",
    lastQBR: "Q2 2026",
    risk: "low",
    riskReason: "Strong engagement and NPS. Renewal not due for 4 quarters.",
    hasFullData: false,
  },
  {
    id: "coutts",
    name: "Coutts Digital",
    type: "UK Private Bank",
    region: "United Kingdom",
    membersOnTen: 2800,
    totalClients: 8500,
    nps: 58,
    npsChange: -4,
    activeRate: 38.1,
    activeRateChange: -2.3,
    renewalDate: "Q4 2026",
    renewalQuartersLeft: 1,
    sponsor: "Priya Nair",
    sponsorTitle: "Director of Digital Propositions",
    lastQBR: "Q1 2026",
    risk: "high",
    riskReason: "NPS dropped 4pts, active rate declining, renewal in 1 quarter. QBR overdue.",
    hasFullData: false,
  },
  {
    id: "sc",
    name: "Standard Chartered Priority",
    type: "Global Retail Bank",
    region: "Singapore / HK",
    membersOnTen: 9400,
    totalClients: 31000,
    nps: 74,
    npsChange: +5,
    activeRate: 42.6,
    activeRateChange: +6.2,
    renewalDate: "Q2 2027",
    renewalQuartersLeft: 3,
    sponsor: "Michelle Tan",
    sponsorTitle: "Head of Priority Banking, APAC",
    lastQBR: "Q2 2026",
    risk: "low",
    riskReason: "Best NPS quarter on record. Strong renewal position.",
    hasFullData: false,
  },
  {
    id: "hsbc",
    name: "HSBC Premier",
    type: "Global Private Bank",
    region: "United Kingdom",
    membersOnTen: 14200,
    totalClients: 48000,
    nps: 66,
    npsChange: -2,
    activeRate: 37.4,
    activeRateChange: -1.8,
    renewalDate: "Q3 2027",
    renewalQuartersLeft: 4,
    sponsor: "David Osei",
    sponsorTitle: "Global Head of Premier Propositions",
    lastQBR: "Q1 2026",
    risk: "medium",
    riskReason: "NPS softening and active rate slipping — QBR overdue, need to re-engage sponsor.",
    hasFullData: false,
  },
  {
    id: "barclays",
    name: "Barclays Private",
    type: "UK Private Bank",
    region: "United Kingdom",
    membersOnTen: 3600,
    totalClients: 11000,
    nps: 79,
    npsChange: +6,
    activeRate: 58.2,
    activeRateChange: +8.1,
    renewalDate: "Q1 2028",
    renewalQuartersLeft: 6,
    sponsor: "Fiona Campbell",
    sponsorTitle: "Director, Private Client Services",
    lastQBR: "Q2 2026",
    risk: "low",
    riskReason: "Strongest active rate in the portfolio. NPS at record high.",
    hasFullData: false,
  },
  {
    id: "emirates",
    name: "Emirates NBD Wealth",
    type: "Middle East Private Bank",
    region: "UAE / Saudi Arabia",
    membersOnTen: 5100,
    totalClients: 17500,
    nps: 61,
    npsChange: -6,
    activeRate: 33.8,
    activeRateChange: -4.2,
    renewalDate: "Q4 2026",
    renewalQuartersLeft: 1,
    sponsor: "Tariq Al-Rashid",
    sponsorTitle: "VP Wealth & Private Banking",
    lastQBR: "Q1 2026",
    risk: "high",
    riskReason: "NPS dropped 6pts, active rate down sharply. Renewal in 1 quarter. Escalation risk.",
    hasFullData: false,
  },
  {
    id: "visa",
    name: "Visa Signature UK",
    type: "Card Network",
    region: "United Kingdom",
    membersOnTen: 22000,
    totalClients: 85000,
    nps: 69,
    npsChange: +2,
    activeRate: 28.4,
    activeRateChange: +1.1,
    renewalDate: "Q2 2027",
    renewalQuartersLeft: 3,
    sponsor: "Laura Shin",
    sponsorTitle: "Head of Premium Card Experiences",
    lastQBR: "Q2 2026",
    risk: "low",
    riskReason: "Large member base with modest but growing active rate. Stable NPS.",
    hasFullData: false,
  },
  {
    id: "natwest",
    name: "NatWest Premier",
    type: "UK Retail Bank",
    region: "United Kingdom",
    membersOnTen: 7800,
    totalClients: 24000,
    nps: 55,
    npsChange: -8,
    activeRate: 31.2,
    activeRateChange: -5.6,
    renewalDate: "Q4 2026",
    renewalQuartersLeft: 1,
    sponsor: "Karen Adeyemi",
    sponsorTitle: "Director of Premier Banking",
    lastQBR: "Q1 2026",
    risk: "high",
    riskReason: "Steepest NPS decline in portfolio this quarter. Active rate collapsing. Immediate intervention needed.",
    hasFullData: false,
  },
];

export const CLIENT = {
  name: "Meridian Private",
  type: "UK Private Bank",
  totalClients: 18000,
  membersOnTen: 6200,
  contractStart: "Q1 2023",
  renewalDate: "Q1 2027",
  sponsor: {
    name: "Sarah Mensah",
    title: "Head of Premium Banking",
    priorities: [
      "Retain HNW clients competing with Coutts and Weatherbys",
      "Demonstrate cost-effectiveness of premium perks to her board",
      "Grow active engagement across the full member base",
    ],
  },
  competitiveContext:
    "Meridian positions itself as the challenger private bank for UK HNW clients. Sarah's board is under pressure to justify the premium perk stack as client acquisition costs rise.",
};

export const CURRENT_QUARTER = {
  label: "Q3 2026",
  prev: "Q2 2026",
};

export const METRICS = {
  activeMembers: {
    value: 2840,
    rate: 45.8,
    prev: 41.0,
    change: "+4.8pp",
    trend: "up" as const,
    label: "Active Members",
    context: "Best quarter since launch. Driven by summer travel demand and a targeted email campaign Meridian ran in May.",
  },
  totalRequests: {
    value: 4500,
    label: "Total Requests",
    context: "Summer peak — travel and dining led. Lifestyle requests up 22% QoQ, suggesting members are testing new categories.",
  },
  nps: {
    value: 71,
    prev: 68,
    change: "+3",
    trend: "up" as const,
    label: "NPS",
    context: "Highest recorded NPS for this account. Benchmark across Ten's UK private banking portfolio: 64.",
  },
  supplierIncome: {
    value: 42000,
    label: "Commission Revenue",
    formatted: "£42k",
    context: "Generated through dining and travel bookings. This offsets roughly 18% of the annual contract cost.",
  },
  topDecileEngagement: {
    value: -6,
    trend: "down" as const,
    label: "Top-Decile Engagement",
    context: "The top 10% of members — disproportionately responsible for supplier income — dropped 6% in engagement. This is the highest-risk segment for renewal.",
    isWatchout: true,
  },
};

export const REQUEST_BREAKDOWN = [
  { category: "Dining", pct: 38, requests: 1710, color: "#7B3FF2" },
  { category: "Travel", pct: 31, requests: 1395, color: "#9b6ff5" },
  { category: "Entertainment", pct: 18, requests: 810, color: "#b99af7" },
  { category: "Lifestyle", pct: 13, requests: 585, color: "#d4c4fa" },
];

export const HEADLINE_MOMENTS = [
  {
    title: "£180k Anniversary Trip",
    description:
      "A member brief arrived with 48 hours notice for a 15-year wedding anniversary. Ten sourced a private villa in Positano, arranged a yacht charter, and secured a private chef. Total booking value: £180,000. Member rating: 5/5.",
    category: "Travel",
  },
  {
    title: "Glastonbury VIP Package",
    description:
      "Sourced last-minute Glastonbury Diamond VIP access for a family of four after the public sale had closed. Included Worthy Farm guest lodging and backstage access. Member called it 'the best thing Ten has done for us'.",
    category: "Entertainment",
  },
  {
    title: "Private Michelin Dining",
    description:
      "Arranged an exclusive after-hours private dining experience at a two-Michelin-star London restaurant for a corporate client event. Covers ten guests, bespoke menu, sommelier pairing. Delivered in four days from brief.",
    category: "Dining",
  },
];

export const VERBATIMS = {
  positive: [
    {
      quote:
        "I sent them an impossible brief — a family ski chalet for New Year in less than a week. They came back with three options and one was better than anything I'd found in a month of searching myself.",
      source: "Member, HNW tier",
      category: "Travel",
    },
    {
      quote:
        "What I appreciate is that they remember. I mentioned once that my wife doesn't eat shellfish. Every restaurant recommendation since then has been perfect.",
      source: "Member, Ultra-HNW tier",
      category: "Dining",
    },
    {
      quote:
        "I've used Amex Platinum and two other concierge services. Ten is the first one where I actually feel like they're on my side, not just ticking a box.",
      source: "Member, HNW tier",
      category: "Lifestyle",
    },
  ],
  negative: [
    {
      quote:
        "The hotel request took longer than I expected given it was fairly last-minute. I know it's hard, but that's the moment I needed them most.",
      source: "Member, HNW tier",
      category: "Travel",
    },
    {
      quote:
        "The itinerary for my multi-city trip felt a bit rushed. I would have appreciated more time to go back and forth on the details.",
      source: "Member, HNW tier",
      category: "Travel",
    },
  ],
};

export const COMING_NEXT = [
  "Black Friday / Cyber Monday retail sourcing push — historically Ten's highest lifestyle request volume week",
  "Winter ski season opening: early chalet and transfer pipeline already building",
  "Targeted re-engagement campaign proposed for the top-decile cohort — personalised outreach via Meridian's relationship managers",
  "Q4 member satisfaction pulse survey launching October",
];
