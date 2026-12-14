// Capabilities (v2). Slugs match the old Squarespace URLs so existing links keep working.
export type Capability = { slug: string; title: string; summary: string; art: 'neural' | 'steps' | 'cycle' | 'curve' | 'gantt' | 'tree' };
export const capabilities: Capability[] = [
  { slug: 'artificial-intelligence-ai', title: 'Artificial Intelligence', summary: 'Find where AI earns its keep, then ship it responsibly.', art: 'neural' },
  { slug: 'people-development', title: 'People Development', summary: 'Grow product leaders who make better calls, faster.', art: 'steps' },
  { slug: 'operational-excellence', title: 'Operational Excellence', summary: 'Fewer handoffs, less rework, steadier delivery.', art: 'cycle' },
  { slug: 'produce-lifecycle-management-plm', title: 'Product Lifecycle', summary: 'One lifecycle from idea to retirement, managed on purpose.', art: 'curve' },
  { slug: 'project-management-office-pmo', title: 'Project Management Office', summary: 'A portfolio view leaders trust, without the bureaucracy.', art: 'gantt' },
  { slug: 'organizational-management', title: 'Organizational Management', summary: 'Roles, structure and decision rights that fit how you build.', art: 'tree' },
];
