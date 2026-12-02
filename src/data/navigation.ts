import { sectors, services } from './expertise';

export const serviceLinks = services.map(({ slug, title }) => ({ label: title, href: `/what-we-do/${slug}/` }));
export const sectorLinks = sectors.map(({ slug, title }) => ({ label: title, href: `/sectors/${slug}/` }));

export const navigation = [
  {
    label: 'Who We Are', href: '/about/', description: 'Our purpose, our values and the standards behind our work.',
    links: [
      { label: 'About SIP', href: '/about/' },
      { label: 'Mission and Vision', href: '/about/#mission-and-vision' },
      { label: 'Core Values', href: '/about/#core-values' },
      { label: 'The SIP Standard', href: '/about/#sip-standard' },
    ],
  },
  { label: 'What We Do', href: '/what-we-do/', description: 'Professional services for planning, managing and improving utility construction delivery.', links: serviceLinks },
  { label: 'Sectors', href: '/sectors/', description: 'The electrical utility construction environments where we apply our expertise.', links: sectorLinks },
  { label: 'Our Approach', href: '/approach/' },
];
