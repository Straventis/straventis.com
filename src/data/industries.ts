// Industry pages (v2). DRAFT copy: written from the market's needs and Straventis' services,
// to be checked against Santhosh's own experience before launch.
export type Industry = {
  slug: string; title: string; art: 'gauge' | 'wave' | 'network' | 'gears';
  a: string; b: string; // accent gradient (start, end)
  tagline: string; summary: string; intro: string;
  needs: [string, string][]; value: [string, string][]; services: string[]; deliverables: [string, string][];
};

export const industries: Industry[] = [
  {
    slug: 'automotive', title: 'Automotive', art: 'gauge', a: '#ff5a36', b: '#ffb547',
    tagline: 'From software-defined vehicles to the showroom.',
    summary: 'Help OEMs, suppliers and mobility teams turn software, data and EV programs into products that ship on time and earn their keep.',
    intro: 'Vehicles are becoming consumer products. The market expects regular updates and new features, and drivers expect cars that are smarter, safer and more reliable, an extension of the living room. Yet most automotive organizations still plan like hardware companies. We help teams bring product discipline to connected, electric and software-defined programs, without losing the safety and quality rigor the industry runs on.',
    needs: [
      ['Software-speed delivery', 'Release cycles measured in weeks, not model years, across vehicle, cloud and app.'],
      ['Clear product ownership', 'One accountable roadmap across OEM, Tier 1 and software partners.'],
      ['Customer and data focus', 'Turning connected-vehicle and dealer data into features drivers actually use.'],
      ['Launch readiness', 'Programs that hit SOP with quality, compliance and the market story in place.'],
    ],
    value: [
      ['Product thinking for hardware cultures', 'We translate between engineering gates and product outcomes so both sides move faster.'],
      ['Roadmaps that survive the program', 'Portfolio and feature roadmaps tied to vehicle programs, budgets and suppliers.'],
      ['Operator-level delivery', 'Cadences, metrics and decision forums that keep cross-company teams shipping.'],
    ],
    services: ['Connected and software-defined vehicle product strategy', 'EV and mobility service roadmaps', 'Feature prioritization and MVP scoping', 'OEM–supplier operating models and governance', 'Go-to-market and launch readiness', 'Leadership coaching for product and program leaders'],
    deliverables: [['Product roadmap', 'Tied to vehicle programs and release trains'], ['Operating model', 'Roles, rituals and decision rights across partners'], ['Launch plan', 'Readiness checklist, metrics and market story']],
  },
  {
    slug: 'media-technology', title: 'Media & Technology', art: 'wave', a: '#ff3d8b', b: '#a855f7',
    tagline: 'Audiences move fast. Your products should too.',
    summary: 'Help media, content and platform teams find what audiences value, ship faster and turn content and data into revenue.',
    intro: 'Media and technology businesses live on attention, and attention shifts every quarter. We help teams sharpen their product bets, use audience data to decide, and build the delivery rhythm to test, learn and scale what works.',
    needs: [
      ['Audience insight that drives decisions', 'Signals from content, social and subscriptions turned into product choices.'],
      ['Faster experimentation', 'Shipping, measuring and iterating on features and formats in weeks.'],
      ['Sustainable monetization', 'Subscription, advertising and partnership models that fit the audience.'],
      ['Responsible AI adoption', 'Using AI in content and workflows with clear guardrails and value.'],
    ],
    value: [
      ['Signal over noise', 'We help teams define the few metrics that matter and act on them. It is the thinking behind our own product, ContentIQ.'],
      ['Platform and content strategy', 'Roadmaps that balance audience growth, creator needs and revenue.'],
      ['Startup-speed execution', 'Lean discovery and delivery rhythms that fit fast-moving teams.'],
    ],
    services: ['Product and platform strategy', 'Audience and content analytics strategy', 'Monetization and pricing models', 'AI product discovery and roadmap', 'Go-to-market and launch', 'Team operating models and delivery rhythms'],
    deliverables: [['Product strategy', 'Audience, value proposition and bets'], ['Metrics framework', 'North star, inputs and dashboards'], ['Experiment roadmap', 'Prioritized tests with success criteria']],
  },
  {
    slug: 'information-technology', title: 'Information Technology', art: 'network', a: '#06b6d4', b: '#3b82f6',
    tagline: 'Run IT like a product company.',
    summary: 'Help IT and digital teams move from projects to products, so platforms, internal tools and services deliver measurable business value.',
    intro: 'Many IT organizations are measured on projects delivered, not outcomes achieved. We help CIOs, platform and digital teams shift to a product operating model, prioritize what matters to the business, and modernize without stalling the work that keeps the company running.',
    needs: [
      ['Project to product shift', 'Persistent teams that own outcomes, not one-off projects.'],
      ['Business alignment', 'A portfolio that leadership understands and funds with confidence.'],
      ['Modernization without disruption', 'Cloud, data and AI programs that land in steps the business can absorb.'],
      ['Adoption, not just delivery', 'Internal products that people actually use and value.'],
    ],
    value: [
      ['Product operating model', 'We design the roles, funding and governance for product-led IT.'],
      ['Portfolio clarity', 'One view of initiatives, value and capacity to guide trade-offs.'],
      ['Enterprise rigor, SMB pragmatism', 'Fortune-500 practices, sized to your team and budget.'],
    ],
    services: ['IT product operating model design', 'Portfolio prioritization and roadmapping', 'Platform and internal product strategy', 'AI and data product discovery', 'Delivery rhythms and governance', 'Change, adoption and leadership coaching'],
    deliverables: [['Target operating model', 'Teams, roles, funding and decision rights'], ['Portfolio roadmap', 'Prioritized by value, risk and capacity'], ['Adoption plan', 'Metrics and rollout for internal products']],
  },
  {
    slug: 'manufacturing', title: 'Manufacturing', art: 'gears', a: '#16a34a', b: '#a3e635',
    tagline: 'Smarter products. Smoother plants.',
    summary: 'Help manufacturers launch new and connected products, digitize operations and get product, engineering and plant teams working to one plan.',
    intro: 'Manufacturers are adding software, data and services to physical products while running plants that cannot stop. We help teams manage the product lifecycle end to end, from idea to the factory floor to the customer, with clear priorities and a delivery rhythm everyone trusts.',
    needs: [
      ['Faster new product introduction', 'Shorter idea-to-launch cycles with fewer late surprises.'],
      ['Connected products and services', 'Adding software, data and recurring revenue to physical products.'],
      ['Digital operations', 'Plant, quality and lifecycle data that drives decisions.'],
      ['Cross-functional alignment', 'Product, engineering, operations and sales working to one roadmap.'],
    ],
    value: [
      ['Lifecycle thinking', 'Stage gates and product discovery working together, not against each other.'],
      ['Pragmatic digital roadmaps', 'Industry 4.0 and AI initiatives sequenced by value and readiness.'],
      ['Operator mindset', 'We work alongside your teams on the floor, not just in the boardroom.'],
    ],
    services: ['Product lifecycle management (PLM) strategy', 'New product introduction and launch readiness', 'Connected product and service roadmaps', 'Digital operations and data strategy', 'Cross-functional operating models', 'Leadership coaching for plant and product leaders'],
    deliverables: [['NPI playbook', 'Gates, owners and readiness criteria'], ['Digital roadmap', 'Initiatives sequenced by value and effort'], ['Operating rhythm', 'Reviews and metrics across product and plant']],
  },
];
