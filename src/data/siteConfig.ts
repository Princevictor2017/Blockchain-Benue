export interface ImpactStat {
  id: string;
  numericValue: number;
  suffix: string;
  label: string;
  detail: string;
  accent: 'emerald' | 'green' | 'mint';
}

export interface FocusArea {
  number: string;
  title: string;
  description: string;
  accent: string;
}

export const SITE_CONFIG = {
  brandName: 'Blockchain Benue',
  tagline: 'Connecting Benue to the global Web3 ecosystem',
  location: 'Benue State, Nigeria',
  logoSrc: '/assets/aistudio/Blockchain_Benue_Logo_cc4b5c8a.jpg',
  mission:
    'To introduce more people to blockchain technology, equip aspiring developers and creators with practical knowledge, connect talented individuals with opportunities, support local innovation, and position Benue as an emerging contributor to the global Web3 ecosystem.',
  vision:
    'To become a recognized force in blockchain adoption, technology education, innovation, and Web3 ecosystem development in Benue State and beyond.',
  independenceStatement:
    'Blockchain Benue is an independent community-led Web3 and technology initiative based in Benue State, Nigeria. It is not a government-owned organization and does not represent or imply official government endorsement.',
  verifiedStats: [
    {
      id: 'members',
      numericValue: 100,
      suffix: '+',
      label: 'Community Members',
      detail: 'Active learners, builders, creators, and contributors across Benue State',
      accent: 'emerald',
    },
    {
      id: 'events',
      numericValue: 7,
      suffix: '',
      label: 'Community Events',
      detail: 'Hands-on workshops, ecosystem meetups, and developer onboarding sessions',
      accent: 'green',
    },
    {
      id: 'attendees',
      numericValue: 500,
      suffix: '+',
      label: 'Event Attendees',
      detail: 'Cumulative participation across in-person workshops and community sessions',
      accent: 'mint',
    },
  ] satisfies ImpactStat[],
  coreValues: [
    {
      number: '01',
      title: 'Education & Empowerment',
      description:
        'Making blockchain concepts, wallets, smart contracts, and digital careers accessible through clear, practical instruction.',
    },
    {
      number: '02',
      title: 'Innovation & Experimentation',
      description:
        'Encouraging builders and creators in Benue to test ideas, ship prototypes, and explore real on-chain applications.',
    },
    {
      number: '03',
      title: 'Collaboration & Community',
      description:
        'Growing together through peer learning, shared mentorship, and welcoming spaces for newcomers and experienced contributors alike.',
    },
    {
      number: '04',
      title: 'Access to Opportunities',
      description:
        'Bridging local talent with global Web3 bounties, grants, hackathons, remote work, and ecosystem programs.',
    },
    {
      number: '05',
      title: 'Developer & Builder Growth',
      description:
        'Supporting technical skill progression from first wallet setup to smart contract engineering and product launches.',
    },
    {
      number: '06',
      title: 'Transparency & Ecosystem Development',
      description:
        'Communicating honestly about community milestones, collaborations, and real opportunities without hype or misinformation.',
    },
  ],
  focusAreas: [
    {
      number: '01',
      title: 'Blockchain Education & Onboarding',
      description:
        'Foundational workshops that introduce newcomers to blockchain fundamentals, self-custody wallets, digital safety, and practical Web3 tools.',
      accent: 'from-emerald-600 to-green-500',
    },
    {
      number: '02',
      title: 'Developer & Builder Support',
      description:
        'Technical sessions, coding meetups, and peer study groups helping aspiring engineers learn smart contracts, SDKs, and dApp development.',
      accent: 'from-green-600 to-emerald-500',
    },
    {
      number: '03',
      title: 'Community Events & Meetups',
      description:
        'Regular physical gatherings in Makurdi and across Benue bringing members together for hands-on demos, talks, and networking.',
      accent: 'from-emerald-500 to-teal-500',
    },
    {
      number: '04',
      title: 'Global Web3 Opportunity Access',
      description:
        'Connecting community members to verified bounty boards, developer grants, hackathons, fellowships, and remote Web3 careers.',
      accent: 'from-green-700 to-emerald-500',
    },
    {
      number: '05',
      title: 'Ecosystem Collaboration',
      description:
        'Hosting educational sessions alongside global and regional Web3 protocols, wallet providers, and builder communities.',
      accent: 'from-emerald-600 to-lime-500',
    },
    {
      number: '06',
      title: 'Creator & Talent Empowerment',
      description:
        'Opening doors for writers, designers, community managers, researchers, and educators to contribute and earn across Web3.',
      accent: 'from-neutral-900 to-emerald-600',
    },
  ] satisfies FocusArea[],
  socialLinks: {
    x: {
      label: 'X (Twitter)',
      handle: '@Blockchainbenue',
      url: 'https://x.com/Blockchainbenue',
    },
    whatsapp: {
      label: 'WhatsApp Community',
      handle: 'Join Blockchain Benue WhatsApp',
      url: 'https://chat.whatsapp.com/FCYc7mhKvQLAgEt2PEVg4h?s=cl&p=a&iam=2',
    },
  },
  contactPlaceholders: {
    email: 'blockchainbenue4@gmail.com',
    location: 'Makurdi, Benue State, Nigeria',
  },
};
