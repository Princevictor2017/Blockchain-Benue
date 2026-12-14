export interface CommunityPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  eventTag: 'Bitget Wallet Workshop' | 'Sui Makurdi Session' | 'Story Community Meetup' | 'Avalanche Team1 Meetup';
  cropClass?: string;
}

export const COMMUNITY_PHOTOS: CommunityPhoto[] = [
  {
    id: 'sui-bencedi-group',
    src: '/assets/aistudio/_DSC1635_2c84d8af.jpg',
    alt: 'Over fifty Blockchain Benue and Sui Makurdi community attendees gathered outside BENCEDI',
    caption: 'Over 50 builders and learners gathered outside BENCEDI during the Sui Makurdi community session.',
    eventTag: 'Sui Makurdi Session',
  },
  {
    id: 'bitget-group-photo',
    src: '/assets/aistudio/photo-output_5_86abf373.jpeg',
    alt: 'Blockchain Benue and Bitget Wallet workshop attendees inside Window on America, Makurdi',
    caption: 'Full-house group photo following the Bitget Wallet × Blockchain Benue workshop at Window on America, Makurdi.',
    eventTag: 'Bitget Wallet Workshop',
  },
  {
    id: 'story-group-booths',
    src: '/assets/aistudio/InShot_20251112_183346807_33f031b2.jpg',
    alt: 'Story Community and Blockchain Benue members seated together at the On-Chain IP meetup',
    caption: 'Community members and contributors gathered at the Story Protocol On-Chain IP & Buildathon meetup.',
    eventTag: 'Story Community Meetup',
  },
  {
    id: 'avalanche-citybay-group',
    src: '/assets/aistudio/20250819_060634_242583a0.jpg',
    alt: 'Builders in Avalanche Team1 and DEXPAY shirts outside City Bay Event Center in Makurdi',
    caption: 'Developers and community organizers outside City Bay Event Center after the Avalanche Team1 meetup.',
    eventTag: 'Avalanche Team1 Meetup',
  },
  {
    id: 'bitget-tools-slide',
    src: '/assets/aistudio/photo-output_2_ce093b55.jpeg',
    alt: 'Speaker presenting the Essential Web3 Tools slide at Window on America, Makurdi',
    caption: 'Breaking down essential Web3 tools—wallets, DEX trackers, and bounty platforms like Superteam Earn.',
    eventTag: 'Bitget Wallet Workshop',
  },
  {
    id: 'story-host-speaking',
    src: '/assets/aistudio/InShot_20251113_094333137_4d1f4bb2.jpg',
    alt: 'Organizer in Blockchain Benue shirt addressing participants at the Story Community meetup',
    caption: 'Community lead welcoming builders and creators to the Story Community session.',
    eventTag: 'Story Community Meetup',
  },
  {
    id: 'sui-speaker-color',
    src: '/assets/aistudio/_DSC1539_bd4fab1c.jpg',
    alt: 'Speaker presenting with microphone in front of Sui Nigeria Community banner',
    caption: 'Technical walkthrough introducing participants to building and shipping in Web3.',
    eventTag: 'Sui Makurdi Session',
  },
  {
    id: 'avalanche-speaker-banner',
    src: '/assets/aistudio/InShot_20250819_012913163_b823d2c5.jpg',
    alt: 'Speaker beside Avalanche Academy banner asking Want to build on Avalanche',
    caption: 'Introducing developers in Benue to Avalanche Academy and ecosystem builder resources.',
    eventTag: 'Avalanche Team1 Meetup',
  },
  {
    id: 'bitget-speaker-room',
    src: '/assets/aistudio/photo-output_6_cc6cab59.jpeg',
    alt: 'Speaker engaging attendees inside Window on America Makurdi workshop',
    caption: 'Interactive Q&A and onboarding discussion at Window on America, Makurdi.',
    eventTag: 'Bitget Wallet Workshop',
  },
  {
    id: 'sui-audience-packed',
    src: '/assets/aistudio/_DSC1410_f0762a00.jpg',
    alt: 'Packed indoor hall of attentive students and developers at the Makurdi bootcamp',
    caption: 'Packed indoor workshop hall filled with aspiring builders and community members.',
    eventTag: 'Sui Makurdi Session',
  },
  {
    id: 'bitget-attendees-tables',
    src: '/assets/aistudio/photo-output_4_0a93b137.jpeg',
    alt: 'Workshop participants seated at tables inside Window on America Makurdi',
    caption: 'Participants following along with practical wallet security exercises.',
    eventTag: 'Bitget Wallet Workshop',
  },
  {
    id: 'story-speaker-screen',
    src: '/assets/aistudio/InShot_20251112_183200907_e7d3c5ce.jpg',
    alt: 'Speaker explaining Story Protocol and the Surreal World Asset Buildathon',
    caption: 'Walking through programmable on-chain IP and buildathon tracks during the Story meetup.',
    eventTag: 'Story Community Meetup',
    cropClass: 'object-[16%_center] scale-[1.3] origin-left',
  },
  {
    id: 'sui-speaker-bw',
    src: '/assets/aistudio/_DSC1356_706a6e65.jpg',
    alt: 'Black and white editorial portrait of speaker on stage during the Sui Makurdi session',
    caption: 'Live developer talk covering ecosystem fundamentals at the Makurdi session.',
    eventTag: 'Sui Makurdi Session',
  },
  {
    id: 'avalanche-audience-front',
    src: '/assets/aistudio/InShot_20250819_092816118_c05d8675.jpg',
    alt: 'Attendees seated facing the Avalanche Team1 screen during technical presentation',
    caption: 'Focused audience listening during the Avalanche Team1 developer presentation.',
    eventTag: 'Avalanche Team1 Meetup',
  },
  {
    id: 'bitget-female-portrait',
    src: '/assets/aistudio/photo-output_8_5d7f6fc1.jpeg',
    alt: 'Smiling participant seated at the Bitget Wallet × Blockchain Benue workshop',
    caption: 'Community members connecting and learning during the Makurdi onboarding session.',
    eventTag: 'Bitget Wallet Workshop',
  },
  {
    id: 'story-member-portrait',
    src: '/assets/aistudio/InShot_20251113_092845929_dad34e36.jpg',
    alt: 'Community member wearing official Blockchain Benue T-shirt at the Story meetup',
    caption: 'Representing Blockchain Benue at the local On-Chain IP community gathering.',
    eventTag: 'Story Community Meetup',
  },
  {
    id: 'sui-engaged-row',
    src: '/assets/aistudio/_DSC1361_fb863fe5.jpg',
    alt: 'Workshop attendees listening attentively during the Makurdi blockchain training',
    caption: 'Peer engagement and active learning across the workshop floor.',
    eventTag: 'Sui Makurdi Session',
  },
  {
    id: 'bitget-focused-table',
    src: '/assets/aistudio/photo-output_7_231b0ed0.jpeg',
    alt: 'Attendees taking notes at Window on America Makurdi',
    caption: 'Taking notes on Web3 discovery tools and wallet best practices.',
    eventTag: 'Bitget Wallet Workshop',
  },
  {
    id: 'bitget-male-portrait',
    src: '/assets/aistudio/photo-output_1__1__874ce796.jpeg',
    alt: 'Smiling participant in white shirt at Bitget Wallet × Blockchain Benue workshop',
    caption: 'Workshop participant sharing feedback during the open community session.',
    eventTag: 'Bitget Wallet Workshop',
  },
  {
    id: 'story-duo-booth',
    src: '/assets/aistudio/InShot_20251112_184204377_f4714b10.jpg',
    alt: 'Two community attendees discussing ideas at the Story Protocol meetup',
    caption: 'Peer conversations and idea exchange during breakout discussions.',
    eventTag: 'Story Community Meetup',
  },
  {
    id: 'avalanche-audience-side',
    src: '/assets/aistudio/InShot_20250819_101728322_bde7a89c.jpg',
    alt: 'Attendees seated in rows during the Avalanche Makurdi meetup',
    caption: 'Local builders and students participating in the Avalanche meetup.',
    eventTag: 'Avalanche Team1 Meetup',
  },
  {
    id: 'bitget-room-wide',
    src: '/assets/aistudio/photo-output_1_5ca1ca9c.jpeg',
    alt: 'Wide classroom view of Window on America Makurdi during Bitget Wallet session',
    caption: 'Session overview inside Window on America, Makurdi.',
    eventTag: 'Bitget Wallet Workshop',
  },
];
