/* ==========================================================================
   BUSINESS DETAILS — edit these and the whole site updates.
   (Page <title>, meta description and Open Graph tags are generated from
   these values too, at build time — see vite.config.ts.)
   ========================================================================== */

export const SITE = {
  name: 'Ember & Mane',
  /** Shown split in the wordmark: first part, ampersand, second part */
  wordmark: ['Ember', '&', 'Mane'] as const,
  practitioner: 'Isla Hart',
  practitionerFirstName: 'Isla',
  location: 'Kent, UK — sessions in person and remote',
  baseArea: 'near Canterbury, Kent',
  travelRadius: '40 miles',
  email: 'hello@emberandmane.co.uk',
  instagram: '@emberandmane',
  instagramUrl: 'https://www.instagram.com/emberandmane',
  /** Year readings began — used in "Readings since…" */
  established: 2016,
  /** Live domain, no trailing slash. Used for canonical + Open Graph URLs. */
  url: 'https://www.emberandmane.co.uk',
  /**
   * While you're still using placeholder art, a small note on each image
   * says what photo belongs there. Set to false once real photos are in.
   */
  showPhotoNotes: true,
} as const;

export const SEO = {
  title: `${SITE.name} — Equine intuitive readings with ${SITE.practitioner}, Kent`,
  description: `Gentle, honest intuitive readings for horses and the people who love them. ${SITE.practitioner} works in person across Kent and remotely from a photograph, alongside — never instead of — your vet.`,
};

/* ==========================================================================
   READINGS & PRICES — placeholder prices; change freely.
   `id` is used by the booking form's service dropdown.
   ========================================================================== */

export const CURRENCY = '£';

export type Service = {
  id: string;
  name: string;
  italic?: string; // optional italic flourish after the name
  duration: string;
  format: string;
  price: number;
  priceNote?: string;
  summary: string;
  includes: string[];
};

export const SERVICES: Service[] = [
  {
    id: 'remote',
    name: 'Remote Reading',
    duration: '45 minutes',
    format: 'From a photograph · anywhere',
    price: 85,
    summary:
      'The reading most people begin with. You send a clear photo and your questions; I sit quietly with your horse’s picture in the early morning and write down everything that comes through.',
    includes: [
      'A focused, photo-based reading',
      'Up to five questions of your choosing',
      'Written notes, usually 1,200–1,800 words, within five working days',
      'One follow-up email within 30 days',
    ],
  },
  {
    id: 'yard-visit',
    name: 'In-Person Yard Visit',
    duration: '90 minutes',
    format: `At your yard · within ${SITE.travelRadius} of Canterbury`,
    price: 160,
    priceNote: 'Travel beyond 40 miles quoted separately',
    summary:
      'Time with your horse in their own space. I watch how they move, how they meet the herd and how they meet you, then we talk it through over the stable door.',
    includes: [
      'Unhurried time with your horse, in hand or at liberty',
      'Observation of movement, routine and herd relationships',
      'A conversation on the day, so you can ask as we go',
      'Written notes within three working days',
    ],
  },
  {
    id: 'deep-dive',
    name: 'Behaviour Deep-Dive',
    duration: 'Two sessions, four weeks apart',
    format: 'Remote or in person',
    price: 240,
    summary:
      'For changes that have crept in and stayed: napping, box-walking, a horse who has gone quiet. Two readings and a month of gentle observation in between, so we can see what shifts.',
    includes: [
      'A first reading plus a full history conversation',
      'A simple observation diary for you to keep between sessions',
      'A second reading to check in and compare',
      'Combined notes with suggested next steps — and referrals to your vet, saddler or trainer where they belong',
    ],
  },
  {
    id: 'memorial',
    name: 'Rainbow Bridge',
    italic: 'memorial reading',
    duration: '60 minutes',
    format: 'Remote · in your own time',
    price: 95,
    summary:
      'For a horse who has passed, whether last week or many years ago. A quiet space to remember them, to ask what you never had the chance to, and to say what was left unsaid.',
    includes: [
      'A gentle, unhurried reading from a favourite photograph',
      'Questions of your choosing, with no time pressure',
      'A written keepsake on heavyweight cream card, posted to you',
      'A PDF copy to keep or share with family',
    ],
  },
  {
    id: 'new-arrival',
    name: 'Young Horse',
    italic: '& new arrival',
    duration: '60 minutes',
    format: 'Remote or in person',
    price: 110,
    summary:
      'For youngsters starting out and horses in their first months somewhere new. We look at what helps them settle — routine, company, space — before small worries become habits.',
    includes: [
      'A reading focused on settling, preferences and confidence',
      'Thoughts on herd introductions and turnout',
      'Written notes within five working days',
      'A 30-day check-in message to see how things are going',
    ],
  },
];

/* ==========================================================================
   NAVIGATION — `id` must match a section id on the page.
   ========================================================================== */

export const NAV_PRIMARY = [
  { id: 'about', label: 'About' },
  { id: 'what-it-is', label: 'The work' },
  { id: 'readings', label: 'Readings' },
  { id: 'how-it-works', label: 'Process' },
  { id: 'journal', label: 'Journal' },
  { id: 'faq', label: 'FAQ' },
] as const;

export const NAV_FULL = [
  { id: 'about', label: 'About Isla', n: '02' },
  { id: 'what-it-is', label: 'What it is', n: '03' },
  { id: 'readings', label: 'Readings & prices', n: '04' },
  { id: 'how-it-works', label: 'How it works', n: '05' },
  { id: 'preparing', label: 'Preparing', n: '06' },
  { id: 'kind-words', label: 'Kind words', n: '07' },
  { id: 'journal', label: 'Journal', n: '08' },
  { id: 'faq', label: 'Questions', n: '09' },
  { id: 'book', label: 'Book a reading', n: '11' },
] as const;
