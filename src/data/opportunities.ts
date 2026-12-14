export const OPPORTUNITY_CATEGORIES = [
  'All',
  'Web3 Jobs',
  'Freelance Opportunities',
  'Writing & Content Bounties',
  'Developer Bounties',
  'Hackathons',
  'Grants & Funding',
  'Ambassador Programs',
  'Community Programs',
  'Learning Resources',
] as const;

export type OpportunityCategory = (typeof OPPORTUNITY_CATEGORIES)[number];

export interface OpportunityPlatform {
  id: string;
  name: string;
  url: string;
  categories: Exclude<OpportunityCategory, 'All'>[];
  summary: string;
  bestFor: string;
  featured: boolean;
  verifiedSource: string;
}

export const INITIAL_OPPORTUNITIES: OpportunityPlatform[] = [
  {
    id: 'superteam-earn',
    name: 'Superteam Earn',
    url: 'https://earn.superteam.fun/',
    categories: ['Developer Bounties', 'Writing & Content Bounties', 'Freelance Opportunities'],
    summary:
      'Global Web3 bounty, freelance project, and grant board connecting builders, designers, writers, and analysts with ecosystem sponsors.',
    bestFor: 'Developers, technical writers, designers, and researchers looking for paid bounties and freelance gigs.',
    featured: true,
    verifiedSource: 'Official Platform',
  },
  {
    id: 'superteam',
    name: 'Superteam',
    url: 'https://superteam.fun/',
    categories: ['Community Programs', 'Grants & Funding', 'Ambassador Programs'],
    summary:
      'Ecosystem network helping creatives, developers, and community operators learn, collaborate, earn, and access regional ecosystem grants.',
    bestFor: 'Builders, community organizers, and ecosystem contributors seeking community programs and grants.',
    featured: true,
    verifiedSource: 'Official Platform',
  },
  {
    id: 'gitcoin',
    name: 'Gitcoin',
    url: 'https://gitcoin.co/',
    categories: ['Grants & Funding', 'Developer Bounties', 'Hackathons'],
    summary:
      'Leading decentralized funding and open-source grants infrastructure supporting public goods, builder rounds, and developer ecosystems.',
    bestFor: 'Open-source builders, Web3 public-goods teams, and community projects seeking grant funding.',
    featured: true,
    verifiedSource: 'Official Platform',
  },
  {
    id: 'dorahacks',
    name: 'DoraHacks',
    url: 'https://dorahacks.io/',
    categories: ['Hackathons', 'Grants & Funding', 'Developer Bounties'],
    summary:
      'Global hackathon organizer and developer incentive platform hosting Web3 buildathons, BUIDL submissions, and ecosystem grant rounds.',
    bestFor: 'Student developers, hackathon teams, and product builders shipping prototypes across ecosystems.',
    featured: true,
    verifiedSource: 'Official Platform',
  },
  {
    id: 'web3-career',
    name: 'Web3.career',
    url: 'https://web3.career/',
    categories: ['Web3 Jobs', 'Freelance Opportunities'],
    summary:
      'Curated remote and on-site Web3 job directory spanning engineering, smart contracts, design, community, marketing, and operations.',
    bestFor: 'Job seekers targeting full-time, part-time, and remote Web3 roles worldwide.',
    featured: true,
    verifiedSource: 'Official Platform',
  },
];

export const OPPORTUNITY_DISCLAIMER =
  'Blockchain Benue curates external Web3 platforms strictly for educational discovery and opportunity access. Blockchain Benue does not guarantee employment, compensation, grants, or acceptance, and does not control third-party listings or deadlines. Always verify details directly on each official platform.';
