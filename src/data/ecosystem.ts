export interface EcosystemEntity {
  id: string;
  name: string;
  category: string;
  relationshipType: 'Past Activity Collaboration' | 'Ecosystem Engagement';
  description: string;
  website: string;
  monogram: string;
  accentGradient: string;
  accentText: string;
}

export const ECOSYSTEM_ENTITIES: EcosystemEntity[] = [
  {
    id: 'solana',
    name: 'Solana',
    category: 'Layer-1 Blockchain Ecosystem',
    relationshipType: 'Ecosystem Engagement',
    description:
      'Community learning pathways, Superteam Earn bounty access, and ecosystem education connecting Benue developers and creators to Solana.',
    website: 'https://solana.com',
    monogram: 'SOL',
    accentGradient: 'from-emerald-600 to-green-500',
    accentText: 'text-emerald-400',
  },
  {
    id: 'avalanche',
    name: 'Avalanche',
    category: 'Smart Contracts Platform',
    relationshipType: 'Past Activity Collaboration',
    description:
      'Past community meetup and Avalanche Academy builder session hosted in Makurdi alongside Avalanche Team1 (At1) contributors.',
    website: 'https://www.avax.network',
    monogram: 'AVAX',
    accentGradient: 'from-neutral-800 to-emerald-700',
    accentText: 'text-emerald-300',
  },
  {
    id: 'bitget-wallet',
    name: 'Bitget Wallet',
    category: 'Web3 Wallet & Onboarding',
    relationshipType: 'Past Activity Collaboration',
    description:
      'Co-hosted practical Web3 wallet and essential tools onboarding workshop at Window on America in Makurdi, Benue State.',
    website: 'https://web3.bitget.com',
    monogram: 'BGW',
    accentGradient: 'from-green-600 to-emerald-500',
    accentText: 'text-emerald-400',
  },
  {
    id: 'story-protocol',
    name: 'Story Protocol',
    category: 'On-Chain Intellectual Property',
    relationshipType: 'Past Activity Collaboration',
    description:
      'Hosted a Story Community education session in Benue introducing creators and builders to On-Chain IP and the Surreal World Asset Buildathon.',
    website: 'https://www.story.foundation',
    monogram: 'IP',
    accentGradient: 'from-emerald-700 to-green-600',
    accentText: 'text-emerald-300',
  },
  {
    id: 'allscale',
    name: 'Allscale',
    category: 'Web3 Ecosystem Collaborator',
    relationshipType: 'Past Activity Collaboration',
    description:
      'Associated with community outreach and Web3 ecosystem initiatives supporting emerging builders and global digital participation.',
    website: 'https://allscale.io',
    monogram: 'AS',
    accentGradient: 'from-neutral-900 to-emerald-600',
    accentText: 'text-emerald-400',
  },
  {
    id: 'skilmony',
    name: 'SkilMony',
    category: 'Skills & Talent Community',
    relationshipType: 'Past Activity Collaboration',
    description:
      'Collaborated across community meetup activities encouraging digital skill building and ecosystem participation in Benue.',
    website: '',
    monogram: 'SM',
    accentGradient: 'from-green-700 to-emerald-500',
    accentText: 'text-emerald-300',
  },
  {
    id: 'blockmasters-academy',
    name: 'BlockMasters Academy',
    category: 'Blockchain Education',
    relationshipType: 'Past Activity Collaboration',
    description:
      'Associated with grassroots blockchain literacy and Web3 training efforts introducing newcomers to foundational concepts.',
    website: '',
    monogram: 'BM',
    accentGradient: 'from-emerald-600 to-teal-600',
    accentText: 'text-emerald-400',
  },
];
