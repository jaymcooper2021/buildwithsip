export const site = {
  name: 'Southern Infrastructure Partners',
  shortName: 'SIP',
  domain: 'buildwithsip.com',
  email: '',
};

export const navigation = [
  { label: 'About', href: '/about/' },
  { label: 'Services', href: '/capabilities/' },
  { label: 'Our approach', href: '/approach/' },
];

export const capabilities = [
  {
    slug: 'project-management',
    title: 'Project management',
    description: 'Connect the schedule, scope and budget from kickoff through closeout.',
    detail: 'We help contractors establish how projects are planned, tracked and handed off. Give project managers and field leads a shared view of what’s due, how the job is tracking and which decisions need attention.',
    topics: ['Project planning and scheduling', 'Cost and progress reporting', 'Change tracking and closeout'],
  },
  {
    slug: 'business-finance',
    title: 'Business finance',
    description: 'See how job performance affects margin, cash flow and growth decisions.',
    detail: 'We help leadership connect what’s happening on individual jobs to the financial picture across the business. Get clearer on where costs are moving, when cash is needed and what the numbers mean for the next decision.',
    topics: ['Job cost and margin visibility', 'Cash flow and forecasting', 'Budget and backlog review'],
  },
  {
    slug: 'operations',
    title: 'Operations',
    description: 'Clarify how people, equipment and information move across jobs.',
    detail: 'We work through where work slows down between estimating, the office and the field. Define who owns each handoff and build routines that fit the way your teams actually work.',
    topics: ['Field-to-office workflows', 'Crew and equipment planning', 'Roles, handoffs and operating routines'],
  },
  {
    slug: 'marketing',
    title: 'Marketing',
    description: 'Show prospective customers what you do and where your crews excel.',
    detail: 'We help contractors explain their capabilities in terms utility customers can use to evaluate a partner. Build a clear message and put it to work across proposals, qualifications materials and your website.',
    topics: ['Positioning and capabilities messaging', 'Proposals and qualifications materials', 'Website and project profiles'],
  },
];

export const sectors = [
  {
    title: 'Distribution',
    image: '/images/distribution-powerline.webp',
    alt: 'A bucket truck beside overhead distribution lines',
  },
  {
    title: 'Transmission',
    image: '/images/transmission-line.webp',
    alt: 'Steel transmission towers along a wooded corridor',
  },
  {
    title: 'Substations',
    image: '/images/electrical-substation.webp',
    alt: 'Outdoor substation with transformers, insulators and steel framework',
  },
];

export const approach = [
  { title: 'Understand how you work', detail: 'We start with a conversation about your projects, priorities and the decisions you’re facing. We look at the reports and routines your team already uses.' },
  { title: 'Agree on what to tackle', detail: 'Together, we choose where to focus and define what progress should look like. That could mean a better job cost review, a cleaner field handoff or a sharper qualifications package.' },
  { title: 'Put the changes to work', detail: 'We work through the changes with the people who will use them. We document decisions, clarify responsibilities and agree on how your team will track progress.' },
];
