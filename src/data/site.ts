import { url } from '../lib/url';

// Self-hosted images live in public/images. governanceFramework still loads from
// Squarespace's CDN until its copy is added (must move before Jan 18 2027).
const sq = (p: string) => `https://images.squarespace-cdn.com/content/v1/696d926ae0da622e1919a2ca/${p}?format=1500w`;

export const images = {
  homeHero: sq('51445dd7-df11-49bc-be0c-4be46b1b6c03/Gemini_Generated_HomePage.png'),
  homeSecondary: sq('7d299d85-1a0c-4309-93d9-24cd35deaf25/ChatGPT_Generated_Homepage.png'),
  governanceBg: sq('7ddf3921-2f08-433a-90d1-f13fb565750c/OurGovernancebackground.png'),
  governanceFramework: sq('9776f0d7-bc69-4cb4-b700-721ce7cea353/Governance+Framework.png'),
  santhosh: url('/images/santhosh.webp'),
};

// Founder's LinkedIn profile URL (confirmed by Santhosh, Dec 14 2026).
export const linkedin = 'https://www.linkedin.com/in/s-thiru';

export const contact = {
  email: 'info@straventis.com',
  phone: '+1 (919) 298-2963',
  phoneHref: '+19192982963',
  address: '4030 Wake Forest Road, STE 349, Raleigh, NC 27609 USA',
};

export const nav = [
  { label: 'Products', href: '/products' },
  { label: 'Industries', href: '/industries' },
  { label: 'Capabilities', href: '/capabilities' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'About Us', href: '/about-us' },
];
