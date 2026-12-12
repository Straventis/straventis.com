// Images still load from Squarespace's CDN for now. They must be copied into
// public/images before the Squarespace plan ends (ClickUp: "Move images...").
const sq = (p: string) => `https://images.squarespace-cdn.com/content/v1/696d926ae0da622e1919a2ca/${p}?format=1500w`;

export const images = {
  homeHero: sq('51445dd7-df11-49bc-be0c-4be46b1b6c03/Gemini_Generated_HomePage.png'),
  homeSecondary: sq('7d299d85-1a0c-4309-93d9-24cd35deaf25/ChatGPT_Generated_Homepage.png'),
  whyUs: sq('4d4e8dde-b4b5-416f-82ec-110f73759c97/Gemini_Generated_Why-Us-removebg.png'),
  governanceBg: sq('7ddf3921-2f08-433a-90d1-f13fb565750c/OurGovernancebackground.png'),
  governanceFramework: sq('9776f0d7-bc69-4cb4-b700-721ce7cea353/Governance+Framework.png'),
  leadershipGrowth: sq('79cefc08-43a1-46f4-b343-58d0fddf09ae/Leading+with+growth+mindset.png'),
  santhosh: sq('a8743418-d974-420e-bb1c-fb886ba2c9c9/5ae83d2b2fe5c1769c0d61290663f6a133da2946e557d9052240bb1719cb4997.png'),
  caleb: sq('1770325670529-SQCUXTXIXYQYKWL0CZ1T/Caleb%2BProfile.png'),
};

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
