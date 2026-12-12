// Prefix internal links with the site's base path, so the same build works at
// straventis.com/ and in the GitHub Pages sandbox at /straventis.com/.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path: string) => (path.startsWith('/') ? base + path : path);
