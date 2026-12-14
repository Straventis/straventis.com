// Product pages (v2). DRAFT copy: expanded from the product descriptions on the old
// Squarespace site. Check against each product's own site before treating as final.
export type Product = {
  slug: string; name: string; kind: string; art: 'orbit' | 'signal';
  a: string; b: string; // accent gradient (start, end)
  href: string; tagline: string; summary: string; intro: string;
  problems: [string, string][]; features: [string, string][]; audience: string[]; principles: [string, string][];
};

export const products: Product[] = [
  {
    slug: 'auri-x', name: 'AURI-X', kind: 'Personal intelligence layer', art: 'orbit', a: '#4f46e5', b: '#14b8a6',
    href: 'https://aurix.straventis.com',
    tagline: 'Your AI workspace. Your infrastructure. Any model.',
    summary: 'One workspace for working with AI, with your conversations, agents and knowledge kept in infrastructure you control. Change the model provider and nothing starts over.',
    intro: 'Most AI tools keep your history, your agents and what they have learned about you inside their own product. Switch tools and you start from zero. AURI-X is one workspace for working with AI where the conversations, the agents and the knowledge stay in infrastructure you control, so the model behind it can change without the work around it being lost.',
    problems: [
      ['Locked-in memory', 'Context you built up over months lives inside one vendor’s product.'],
      ['Scattered tools', 'A different app for chat, agents, notes and documents, none of them connected.'],
      ['Model churn', 'Better models ship every few months, and every switch means rebuilding your setup.'],
      ['Unclear data control', 'Hard to say where your conversations and files actually live.'],
    ],
    features: [
      ['One workspace', 'Conversations, agents and knowledge in a single place instead of spread across tools.'],
      ['Your infrastructure', 'Your data stays in storage you own and control, not locked inside someone else’s product.'],
      ['Swap the model, keep the work', 'Change the model provider without the workspace, memory or agents starting over.'],
    ],
    audience: ['Founders and operators who live in AI tools every day', 'Consultants and advisors who carry context across clients', 'Small teams that want shared AI knowledge without vendor lock-in', 'Anyone who wants to own their AI history'],
    principles: [['Ownership', 'Your context is an asset. It should belong to you.'], ['Portability', 'No single model provider should hold your work hostage.'], ['Focus', 'One place to think, instead of ten tabs.']],
  },
  {
    slug: 'contentiq', name: 'ContentIQ', kind: 'Content intelligence', art: 'signal', a: '#f97316', b: '#e11d48',
    href: 'https://contentiq.straventis.com',
    tagline: 'Stop collecting metrics. Start reading the signal.',
    summary: 'Brings your social performance, audience growth, content patterns and conversations into one focused view, so you can see what is working and why.',
    intro: 'Every platform gives you a dashboard, and none of them agree. ContentIQ brings your social performance, audience growth, content patterns and conversations into one focused view. The goal is not more numbers. It is a clear read on what is working, for whom, and what to do next.',
    problems: [
      ['Dashboard sprawl', 'Each platform reports its own numbers in its own way.'],
      ['Vanity metrics', 'Likes and impressions that look good but don’t guide a decision.'],
      ['Hidden patterns', 'Which topics, formats and timing actually move your audience is hard to see.'],
      ['Lost conversations', 'Comments and replies that matter get buried across apps.'],
    ],
    features: [
      ['One focused view', 'Performance, growth, content and conversations together, not in five tabs.'],
      ['Patterns, not just totals', 'See which content themes and formats earn attention over time.'],
      ['Signal you can act on', 'Clear takeaways on what to keep doing, change or stop.'],
    ],
    audience: ['Founders building a personal or company brand', 'Creators and consultants who publish regularly', 'Marketing and comms teams at small companies', 'Anyone tired of exporting spreadsheets from five platforms'],
    principles: [['Clarity', 'Fewer, better numbers beat more charts.'], ['Context', 'A metric only matters next to what caused it.'], ['Action', 'Every view should end in a decision.']],
  },
];
