// Memvalidasi hierarki layanan (pilar -> anak -> topik) sebelum Astro membangun rute.
// Setiap `parent` wajib menunjuk slug yang ada, aktif, maksimal tiga tingkat, dan tanpa siklus.
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const servicesDir = path.resolve('src/content/services');
const errors = [];
const services = new Map();

for (const file of await markdownFiles(servicesDir)) {
  const label = path.relative(process.cwd(), file);
  const source = await readFile(file, 'utf8');
  const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!frontmatter) {
    errors.push(label + ': frontmatter tidak ditemukan');
    continue;
  }
  const fields = {};
  for (const line of frontmatter[1].split(/\r?\n/)) {
    const match = line.match(/^(slug|parent|draft|status):\s*(.+?)\s*$/);
    if (!match) continue;
    fields[match[1]] = match[2].replace(/^["']|["']$/g, '');
  }
  if (!fields.slug) {
    errors.push(label + ': field "slug" wajib ada');
    continue;
  }
  if (services.has(fields.slug)) {
    errors.push(label + ': slug "' + fields.slug + '" juga dipakai ' + services.get(fields.slug).label);
    continue;
  }
  services.set(fields.slug, {
    label,
    slug: fields.slug,
    parent: fields.parent,
    active: fields.draft !== 'true' && (fields.status ?? 'active') === 'active',
  });
}

for (const service of services.values()) {
  const visited = new Set([service.slug]);
  let current = service;
  let depth = 1;
  while (current.parent) {
    const parentSlug = current.parent;
    if (visited.has(parentSlug)) {
      errors.push(service.label + ': siklus parent terdeteksi pada "' + parentSlug + '"');
      break;
    }
    const parent = services.get(parentSlug);
    if (!parent) {
      errors.push(service.label + ': parent "' + parentSlug + '" tidak ditemukan');
      break;
    }
    visited.add(parentSlug);
    depth++;
    if (depth > 3) {
      errors.push(service.label + ': hierarki layanan melebihi tiga tingkat');
      break;
    }
    if (!parent.active) {
      errors.push(service.label + ': parent "' + parentSlug + '" tidak aktif');
      break;
    }
    current = parent;
  }
}

if (errors.length) {
  console.error('Service hierarchy check failed: ' + errors.length + ' issue(s) across ' + services.size + ' services.\n');
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  const pillars = [...services.values()].filter((service) => !service.parent).length;
  console.log('Service hierarchy check passed: ' + services.size + ' services (' + pillars + ' pillars).');
}

async function markdownFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true }).catch(() => []);
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await markdownFiles(fullPath));
    else if (entry.isFile() && entry.name.endsWith('.md')) files.push(fullPath);
  }
  return files;
}
