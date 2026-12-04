// Fills src/data/publications.yml from your INSPIRE-HEP author profile.
// Usage: node scripts/fetch-publications.mjs   (env INSPIRE_AUTHOR_ID overrides the default)
import { writeFileSync } from 'node:fs';

const AUTHOR_ID = process.env.INSPIRE_AUTHOR_ID || '1055520';
const OUT = new URL('../src/data/publications.yml', import.meta.url);
const FIELDS = [
  'titles', 'authors.full_name', 'author_count', 'collaborations', 'publication_info',
  'arxiv_eprints', 'dois', 'control_number', 'earliest_date',
].join(',');

const MAX_LISTED_AUTHORS = 5;
const SMALL_AUTHOR_MAX = 10; // no collaboration and at most this many authors => "Small Author"

// Category shown on the Publications page. Add a new collaboration by adding a line here
// (and the same name to the `group` list in src/content.config.ts and GROUPS in publications.astro).
function formatGroup(m) {
  const collabs = (m.collaborations || []).map((c) => c.value.toUpperCase());
  if (collabs.some((c) => c.includes('SBND'))) return 'SBND Collaboration';
  if (collabs.some((c) => c.includes('DUNE'))) return 'DUNE Collaboration';
  if (collabs.length > 0) return 'Other';
  const n = m.author_count ?? (m.authors || []).length;
  return n <= SMALL_AUTHOR_MAX ? 'Small Author' : 'Other';
}

function shortName(full) {
  const [last, first = ''] = full.split(',').map((s) => s.trim());
  const initials = first.split(/[\s-]+/).filter(Boolean).map((w) => `${w[0]}.`).join(' ');
  return initials ? `${initials} ${last}` : last;
}

function formatAuthors(m) {
  if (m.collaborations?.length) return `${m.collaborations[0].value} Collaboration`;
  const names = (m.authors || []).map((a) => shortName(a.full_name));
  if (names.length <= MAX_LISTED_AUTHORS) return names.join(', ');
  return `${names[0]} et al.`;
}

function formatVenue(m) {
  const j = (m.publication_info || []).find((p) => p.journal_title);
  if (j) return [j.journal_title, j.journal_volume, j.artid || j.page_start].filter(Boolean).join(' ');
  const ax = m.arxiv_eprints?.[0]?.value;
  return ax ? `arXiv:${ax}` : 'Preprint';
}

function formatLink(m) {
  const doi = m.dois?.[0]?.value;
  if (doi) return `https://doi.org/${doi}`;
  const ax = m.arxiv_eprints?.[0]?.value;
  if (ax) return `https://arxiv.org/abs/${ax}`;
  return `https://inspirehep.net/literature/${m.control_number}`;
}

async function fetchAll() {
  const records = [];
  let url = `https://inspirehep.net/api/literature?q=${encodeURIComponent(`authors.recid:${AUTHOR_ID}`)}` +
    `&sort=mostrecent&size=100&fields=${FIELDS}`;
  while (url) {
    const res = await fetch(url, { headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error(`INSPIRE returned ${res.status} for ${url}`);
    const data = await res.json();
    records.push(...data.hits.hits.map((h) => h.metadata));
    url = data.links?.next || null;
  }
  return records;
}

const q = (s) => JSON.stringify(s); // JSON strings are valid YAML scalars
const records = await fetchAll();
if (records.length === 0) throw new Error('INSPIRE returned no records; leaving publications.yml untouched.');

const entries = records.map((m) => {
  const year = Number((m.earliest_date || '').slice(0, 4)) || new Date().getFullYear();
  return [
    `- id: ${q(`inspire-${m.control_number}`)}`,
    `  title: ${q(m.titles?.[0]?.title || 'Untitled')}`,
    `  authors: ${q(formatAuthors(m))}`,
    `  venue: ${q(formatVenue(m))}`,
    `  group: ${q(formatGroup(m))}`,
    `  year: ${year}`,
    `  link: ${q(formatLink(m))}`,
  ].join('\n');
});

writeFileSync(OUT, `# AUTO-GENERATED from INSPIRE author ${AUTHOR_ID} by scripts/fetch-publications.mjs\n# (re-generated on every deploy; edit the script, not this file)\n${entries.join('\n')}\n`);
console.log(`Wrote ${entries.length} publications.`);
