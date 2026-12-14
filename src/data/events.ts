export type EventStatus = 'past' | 'upcoming';

export interface CommunityEvent {
  id: string;
  slug: string;
  title: string;
  status: EventStatus;
  category: string;
  dateLabel: string;
  venue: string;
  summary: string;
  description: string;
  highlights: string[];
  speakersNote: string;
  registrationNote: string;
  coverImage: string;
  coverImageClass?: string;
  galleryImages: string[];
  ecosystemContext: string;
}

export const COMMUNITY_EVENTS: CommunityEvent[] = [
  {
    id: 'bitget-wallet-makurdi',
    slug: 'bitget-wallet-web3-tools-workshop-makurdi',
    title: 'Bitget Wallet × Blockchain Benue: Essential Web3 Tools Workshop',
    status: 'past',
    category: 'Workshop & Onboarding',
    dateLabel: 'Past Event · Date Editable',
    venue: 'Window on America, Makurdi, Benue State',
    summary:
      'A practical hands-on workshop introducing attendees in Makurdi to self-custody wallets, DeFi tools, market explorers, and earning platforms.',
    description:
      'Hosted at Window on America in Makurdi, this collaborative community workshop walked attendees through core Web3 tools—covering wallet security, decentralized exchanges, on-chain analytics platforms, and global earning portals such as Superteam Earn and Layer3.',
    highlights: [
      'Hands-on walkthrough of Bitget Wallet and self-custody fundamentals',
      'Overview of essential Web3 research, DEX, and discovery platforms',
      'Interactive Q&A with local learners, creators, and emerging builders',
    ],
    speakersNote: 'Community facilitators & Bitget Wallet representatives [Speaker names editable]',
    registrationNote: 'Event concluded · Recap & community gallery available',
    coverImage: '/assets/aistudio/photo-output_5_86abf373.jpeg',
    galleryImages: [
      '/assets/aistudio/photo-output_5_86abf373.jpeg',
      '/assets/aistudio/photo-output_2_ce093b55.jpeg',
      '/assets/aistudio/photo-output_6_cc6cab59.jpeg',
      '/assets/aistudio/photo-output_4_0a93b137.jpeg',
      '/assets/aistudio/photo-output_7_231b0ed0.jpeg',
      '/assets/aistudio/photo-output_1_5ca1ca9c.jpeg',
    ],
    ecosystemContext: 'Bitget Wallet × Blockchain Benue',
  },
  {
    id: 'sui-makurdi-bencedi',
    slug: 'sui-makurdi-from-zero-to-suiperstar-bootcamp',
    title: 'From Zero to SUI-perstar: Sui Makurdi Community Session',
    status: 'past',
    category: 'Developer & Community Bootcamp',
    dateLabel: 'Past Event · Date Editable',
    venue: 'Benue Centre for Enterprise Development and Innovation (BENCEDI), Makurdi',
    summary:
      'A high-attendance community workshop uniting dozens of builders, students, and Web3 enthusiasts in Makurdi around Move development and ecosystem participation.',
    description:
      'Held in collaboration with the Sui Nigeria Community in Makurdi, this packed indoor and outdoor gathering brought over fifty enthusiastic participants together for technical talks, onboarding sessions, and peer collaboration outside BENCEDI.',
    highlights: [
      'Introduction to the Sui ecosystem, Move smart contracts, and builder pathways',
      'Full-room indoor educational talks and guided onboarding',
      'Large community group networking session outside BENCEDI',
    ],
    speakersNote: 'Sui Nigeria & Makurdi community facilitators [Speaker names editable]',
    registrationNote: 'Event concluded · Recap & community gallery available',
    coverImage: '/assets/aistudio/_DSC1635_2c84d8af.jpg',
    galleryImages: [
      '/assets/aistudio/_DSC1635_2c84d8af.jpg',
      '/assets/aistudio/_DSC1539_bd4fab1c.jpg',
      '/assets/aistudio/_DSC1356_706a6e65.jpg',
      '/assets/aistudio/_DSC1361_fb863fe5.jpg',
      '/assets/aistudio/_DSC1410_f0762a00.jpg',
    ],
    ecosystemContext: 'Sui Nigeria Community · Makurdi',
  },
  {
    id: 'story-protocol-onchain-ip',
    slug: 'story-community-on-chain-ip-buildathon-session',
    title: 'Story Community × Blockchain Benue: The Future of On-Chain IP',
    status: 'past',
    category: 'Creator & Buildathon Session',
    dateLabel: 'Past Event · Date Editable',
    venue: 'Makurdi, Benue State [Exact venue editable]',
    summary:
      'Exploring programmable intellectual property on-chain and preparing local creators and developers for the Surreal World Asset Buildathon.',
    description:
      'Bringing together creators, storytellers, designers, and Web3 developers in Benue, this session examined how Story Protocol enables programmable on-chain IP ownership, licensing, and participation in global buildathons.',
    highlights: [
      'Deep dive into On-Chain IP and the Surreal World Asset Buildathon',
      'Engaging creators, community builders, and SkilMony contributors',
      'Collaborative breakout discussions in an interactive lounge setting',
    ],
    speakersNote: 'Blockchain Benue hosts & Story Community leads [Speaker names editable]',
    registrationNote: 'Event concluded · Recap & community gallery available',
    coverImage: '/assets/aistudio/InShot_20251112_183346807_33f031b2.jpg',
    galleryImages: [
      '/assets/aistudio/InShot_20251112_183346807_33f031b2.jpg',
      '/assets/aistudio/InShot_20251113_094333137_4d1f4bb2.jpg',
      '/assets/aistudio/InShot_20251112_184204377_f4714b10.jpg',
      '/assets/aistudio/InShot_20251113_092845929_dad34e36.jpg',
      '/assets/aistudio/InShot_20251112_183200907_e7d3c5ce.jpg',
    ],
    ecosystemContext: 'Story Protocol Community × Blockchain Benue',
  },
  {
    id: 'avalanche-academy-makurdi',
    slug: 'avalanche-academy-team1-makurdi-meetup',
    title: 'Avalanche Academy & Team1 Meetup in Makurdi',
    status: 'past',
    category: 'Ecosystem Developer Meetup',
    dateLabel: 'Past Event · Date Editable',
    venue: 'City Bay Event Center, Makurdi, Benue State',
    summary:
      'Introducing Benue developers and Web3 contributors to building on Avalanche, Avalanche Academy resources, and Team1 community programs.',
    description:
      'Hosted at City Bay Event Center, this Avalanche Team1 (At1) meetup introduced local developers, payment innovators, and students to building scalable decentralized applications and participating in Avalanche Academy.',
    highlights: [
      'Presentation on building on Avalanche and Avalanche Academy learning tracks',
      'Community networking with Team1 builders and DEXPAY contributors',
      'Actionable guidance on developer onboarding and ecosystem programs',
    ],
    speakersNote: 'Avalanche Team1 representatives & local organizers [Speaker names editable]',
    registrationNote: 'Event concluded · Recap & community gallery available',
    coverImage: '/assets/aistudio/20250819_060634_242583a0.jpg',
    galleryImages: [
      '/assets/aistudio/20250819_060634_242583a0.jpg',
      '/assets/aistudio/InShot_20250819_012913163_b823d2c5.jpg',
      '/assets/aistudio/InShot_20250819_092816118_c05d8675.jpg',
      '/assets/aistudio/InShot_20250819_101728322_bde7a89c.jpg',
    ],
    ecosystemContext: 'Avalanche Team1 (At1) · Avalanche Academy',
  },
];
