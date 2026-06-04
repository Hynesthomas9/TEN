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

// ── Per-account detail data (request mix, moments, verbatims)
export interface AccountDetail {
  requestBreakdown: { category: string; pct: number; requests: number; color: string }[];
  moments: { title: string; description: string; category: string }[];
  verbatims: {
    positive: { quote: string; source: string }[];
    negative: { quote: string; source: string }[];
  };
}

export const ACCOUNT_DETAILS: Record<string, AccountDetail> = {
  meridian: {
    requestBreakdown: [
      { category: "Dining", pct: 38, requests: 1710, color: "#7B3FF2" },
      { category: "Travel", pct: 31, requests: 1395, color: "#9b6ff5" },
      { category: "Entertainment", pct: 18, requests: 810, color: "#b99af7" },
      { category: "Lifestyle", pct: 13, requests: 585, color: "#d4c4fa" },
    ],
    moments: [
      { title: "£180k Anniversary Trip", description: "A member brief arrived with 48 hours notice for a 15-year wedding anniversary. Ten sourced a private villa in Positano, arranged a yacht charter, and secured a private chef. Member rating: 5/5.", category: "Travel" },
      { title: "Glastonbury VIP Package", description: "Sourced last-minute Glastonbury Diamond VIP access for a family of four after the public sale had closed. Included Worthy Farm guest lodging and backstage access.", category: "Entertainment" },
      { title: "Private Michelin Dining", description: "Arranged an exclusive after-hours private dining experience at a two-Michelin-star London restaurant for a corporate client event. Delivered in four days from brief.", category: "Dining" },
    ],
    verbatims: {
      positive: [
        { quote: "I sent them an impossible brief — a family ski chalet for New Year in less than a week. They came back with three options, one better than anything I'd found myself.", source: "Member, HNW tier" },
        { quote: "What I appreciate is that they remember. I mentioned once that my wife doesn't eat shellfish. Every recommendation since has been perfect.", source: "Member, Ultra-HNW tier" },
      ],
      negative: [
        { quote: "The hotel request took longer than I expected. I know it's hard, but that's the moment I needed them most.", source: "Member, HNW tier" },
        { quote: "The itinerary for my multi-city trip felt a bit rushed. I'd have appreciated more back-and-forth on the details.", source: "Member, HNW tier" },
      ],
    },
  },
  rbc: {
    requestBreakdown: [
      { category: "Travel", pct: 42, requests: 1890, color: "#7B3FF2" },
      { category: "Dining", pct: 29, requests: 1305, color: "#9b6ff5" },
      { category: "Lifestyle", pct: 17, requests: 765, color: "#b99af7" },
      { category: "Entertainment", pct: 12, requests: 540, color: "#d4c4fa" },
    ],
    moments: [
      { title: "Trans-Canada Rail Journey", description: "Full bespoke itinerary for a member's 30th anniversary — private cabin on the Rocky Mountaineer, lodge stays, and a heli-skiing day. Planned in under a week.", category: "Travel" },
      { title: "Toronto Restaurant Buyout", description: "Secured exclusive buyout of a Michelin-recommended Toronto restaurant for a member's 50th birthday dinner. 22 guests, custom tasting menu.", category: "Dining" },
    ],
    verbatims: {
      positive: [
        { quote: "They got us into a fully booked lodge in Whistler over Christmas. I still don't know how they did it.", source: "Member, HNW tier" },
        { quote: "Fast, professional, and they actually listen. The brief I gave was vague — what came back was better than I imagined.", source: "Member, Ultra-HNW tier" },
      ],
      negative: [
        { quote: "Response times on weekends could be quicker — I had a time-sensitive request on a Saturday that took a few hours.", source: "Member, HNW tier" },
      ],
    },
  },
  coutts: {
    requestBreakdown: [
      { category: "Dining", pct: 44, requests: 990, color: "#7B3FF2" },
      { category: "Travel", pct: 26, requests: 585, color: "#9b6ff5" },
      { category: "Entertainment", pct: 19, requests: 428, color: "#b99af7" },
      { category: "Lifestyle", pct: 11, requests: 248, color: "#d4c4fa" },
    ],
    moments: [
      { title: "Wimbledon Debenture Access", description: "Sourced Centre Court debenture seats for the men's final with one week's notice. Included hospitality package and member transfer.", category: "Entertainment" },
      { title: "Scottish Estate Weekend", description: "Arranged a private estate weekend in the Cairngorms — fishing, stalking, and a private chef. Fully booked within the member's preferred window.", category: "Lifestyle" },
    ],
    verbatims: {
      positive: [
        { quote: "The dining recommendations are consistently excellent. They know my preferences better than I do at this point.", source: "Member, HNW tier" },
      ],
      negative: [
        { quote: "I've noticed a slight dip in response quality compared to last year. Hoping it's a blip.", source: "Member, Ultra-HNW tier" },
        { quote: "Had a request dropped — no follow-up, I had to chase. That shouldn't happen.", source: "Member, HNW tier" },
      ],
    },
  },
  hsbc: {
    requestBreakdown: [
      { category: "Travel", pct: 35, requests: 3220, color: "#7B3FF2" },
      { category: "Dining", pct: 33, requests: 3036, color: "#9b6ff5" },
      { category: "Lifestyle", pct: 20, requests: 1840, color: "#b99af7" },
      { category: "Entertainment", pct: 12, requests: 1104, color: "#d4c4fa" },
    ],
    moments: [
      { title: "Dubai Private Terminal", description: "Arranged private terminal access and a curated 10-day UAE itinerary for a Premier member family relocating from London. Included school introductions and concierge on arrival.", category: "Travel" },
      { title: "Hong Kong Tasting Table", description: "Secured a last-minute chef's table at a three-Michelin-star Hong Kong restaurant for a member visiting for one night only.", category: "Dining" },
    ],
    verbatims: {
      positive: [
        { quote: "I use the service mostly for travel and it's genuinely excellent — better than any travel agent I've ever used.", source: "Member, Premier tier" },
        { quote: "They handled a complicated family trip across four countries without a single issue. Remarkable.", source: "Member, Premier tier" },
      ],
      negative: [
        { quote: "The lifestyle category feels thinner than travel and dining. Would love to see more in that space.", source: "Member, Premier tier" },
      ],
    },
  },
  barclays: {
    requestBreakdown: [
      { category: "Dining", pct: 40, requests: 1160, color: "#7B3FF2" },
      { category: "Travel", pct: 28, requests: 812, color: "#9b6ff5" },
      { category: "Entertainment", pct: 22, requests: 638, color: "#b99af7" },
      { category: "Lifestyle", pct: 10, requests: 290, color: "#d4c4fa" },
    ],
    moments: [
      { title: "Glyndebourne Private Box", description: "Sourced a private box for the opening night of a sold-out Glyndebourne production, with pre-show champagne hamper on the lawn. Three days' notice.", category: "Entertainment" },
      { title: "Amalfi Villa & Boat", description: "Full Amalfi coast package for a member's family holiday — private villa, daily boat charter, and restaurant reservations every evening.", category: "Travel" },
    ],
    verbatims: {
      positive: [
        { quote: "Best perk that comes with my account, full stop. I'd genuinely miss it if it went away.", source: "Member, HNW tier" },
        { quote: "They found me a table at a restaurant with a 6-month waiting list. In two days.", source: "Member, HNW tier" },
        { quote: "Always professional, always responsive. Exactly what a concierge service should feel like.", source: "Member, Private tier" },
      ],
      negative: [],
    },
  },
  emirates: {
    requestBreakdown: [
      { category: "Travel", pct: 48, requests: 1632, color: "#7B3FF2" },
      { category: "Lifestyle", pct: 24, requests: 816, color: "#9b6ff5" },
      { category: "Dining", pct: 18, requests: 612, color: "#b99af7" },
      { category: "Entertainment", pct: 10, requests: 340, color: "#d4c4fa" },
    ],
    moments: [
      { title: "Saudi Vision 2030 Site Visit", description: "Coordinated a private tour of NEOM for a member with business interests in the region — including logistics, accommodation, and government liaison support.", category: "Lifestyle" },
      { title: "Maldives Private Island", description: "Arranged exclusive buyout of a private island resort for a member's extended family — 12 guests, two weeks, fully staffed.", category: "Travel" },
    ],
    verbatims: {
      positive: [
        { quote: "For travel in this region, no one else comes close. The local knowledge is exceptional.", source: "Member, Wealth tier" },
      ],
      negative: [
        { quote: "Response times have slowed considerably this quarter. It's affecting my confidence in the service.", source: "Member, Wealth tier" },
        { quote: "A restaurant recommendation was badly off — felt like it wasn't checked before being sent.", source: "Member, Wealth tier" },
      ],
    },
  },
  visa: {
    requestBreakdown: [
      { category: "Dining", pct: 36, requests: 2851, color: "#7B3FF2" },
      { category: "Entertainment", pct: 30, requests: 2376, color: "#9b6ff5" },
      { category: "Travel", pct: 22, requests: 1742, color: "#b99af7" },
      { category: "Lifestyle", pct: 12, requests: 950, color: "#d4c4fa" },
    ],
    moments: [
      { title: "Formula 1 Paddock Club", description: "Secured Paddock Club access at the British Grand Prix for a cardholder, including garage tour and driver meet-and-greet. Sourced with two weeks' notice.", category: "Entertainment" },
      { title: "Christmas at Claridge's", description: "Booked the signature Christmas suite at Claridge's for a family of four during fully sold-out peak dates. Complete with personalised in-room decoration.", category: "Lifestyle" },
    ],
    verbatims: {
      positive: [
        { quote: "I didn't expect much from a card benefit. I was completely wrong — this is genuinely premium.", source: "Cardholder, Signature tier" },
        { quote: "Got tickets to a sold-out show my kids had been desperate to see. Made us look like heroes.", source: "Cardholder, Signature tier" },
      ],
      negative: [
        { quote: "The app experience for submitting requests could be smoother. Feels like it lags behind the service quality.", source: "Cardholder, Signature tier" },
      ],
    },
  },
  natwest: {
    requestBreakdown: [
      { category: "Dining", pct: 41, requests: 2028, color: "#7B3FF2" },
      { category: "Travel", pct: 30, requests: 1485, color: "#9b6ff5" },
      { category: "Entertainment", pct: 17, requests: 842, color: "#b99af7" },
      { category: "Lifestyle", pct: 12, requests: 594, color: "#d4c4fa" },
    ],
    moments: [
      { title: "Henley Royal Regatta", description: "Arranged a private hospitality enclosure at Henley for a member's corporate team — 20 guests, catering, and same-day boat access.", category: "Entertainment" },
    ],
    verbatims: {
      positive: [
        { quote: "When it works, it's brilliant. The dining team in particular are excellent.", source: "Member, Premier tier" },
      ],
      negative: [
        { quote: "Three requests in a row came back with options that didn't match my brief at all. Very frustrating.", source: "Member, Premier tier" },
        { quote: "I've started using a competitor because I can't rely on response times anymore.", source: "Member, Premier tier" },
      ],
    },
  },
  sc: {
    requestBreakdown: [
      { category: "Travel", pct: 39, requests: 3549, color: "#7B3FF2" },
      { category: "Dining", pct: 28, requests: 2548, color: "#9b6ff5" },
      { category: "Lifestyle", pct: 21, requests: 1910, color: "#b99af7" },
      { category: "Entertainment", pct: 12, requests: 1092, color: "#d4c4fa" },
    ],
    moments: [
      { title: "Bali Wellness Retreat", description: "Sourced and booked a private wellness villa in Ubud for a Priority Banking member — personalised programme, chef, and daily transport. Planned in under 72 hours.", category: "Lifestyle" },
      { title: "Singapore Grand Prix Suites", description: "Secured marina-view suites for the Singapore GP for a group of eight members, with pre-race paddock access.", category: "Entertainment" },
    ],
    verbatims: {
      positive: [
        { quote: "The Asia coverage is genuinely unmatched. They know exactly where to go and who to call.", source: "Member, Priority tier" },
        { quote: "Fastest turnaround I've ever seen on a complex travel brief. Response within the hour, confirmed by end of day.", source: "Member, Priority tier" },
        { quote: "This is the one thing I always mention when people ask why I stay with Standard Chartered.", source: "Member, Priority tier" },
      ],
      negative: [],
    },
  },
};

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
