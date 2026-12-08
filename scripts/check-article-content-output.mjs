// Memastikan setiap artikel dan panduan terbit benar-benar merender isinya di output build.
// Kasus yang dicegah: frontmatter terpotong atau blocks kosong, sehingga halaman
// terbit tanpa satu pun section (data hilang diam-diam karena blocks punya default []).
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { ui } from '../src/config/ui.ts';

const contentSources = [
  { contentDir: path.resolve('src/content/articles'), distDir: 'artikel', relatedType: 'service', pageType: 'content' },
  { contentDir: path.resolve('src/content/guides'), distDir: 'panduan', relatedType: 'service', pageType: 'content' },
  { contentDir: path.resolve('src/content/services'), distDir: 'layanan', relatedType: null, pageType: 'service' },
];
const serviceContentDir = path.resolve('src/content/services');
const distRoot = path.resolve('dist');
const errors = [];
let checked = 0;
let skipped = 0;

try {
  await stat(distRoot);
  await stat(serviceContentDir);
} catch {
  console.error('Article content output check failed: build output directory "dist" does not exist. Run the Astro build first.');
  process.exit(1);
}

const serviceRecords = new Map();
for (const file of await markdownFiles(serviceContentDir)) {
  const source = await readFile(file, 'utf8');
  const frontmatter = source.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
  const id = Number(frontmatter.match(/^id:\s*(\d+)\s*$/m)?.[1]);
  const slug = unquote(frontmatter.match(/^slug:\s*(.+)$/m)?.[1] ?? path.basename(file, '.md'));
  const draft = /^draft:\s*["']?true["']?\s*$/m.test(frontmatter);
  const active = !/^status:\s*["']?inactive["']?\s*$/m.test(frontmatter);
  const title = unquote(frontmatter.match(/^title:\s*(.+)$/m)?.[1] ?? '');
  const parent = unquote(frontmatter.match(/^parent:\s*(.+)$/m)?.[1] ?? '');
  const ctaHeading = unquote(frontmatter.match(/^ctaHeading:\s*(.+)$/m)?.[1] ?? '');
  const ctaText = unquote(frontmatter.match(/^ctaText:\s*(.+)$/m)?.[1] ?? '');
  const ctaButton = unquote(frontmatter.match(/^ctaButton:\s*(.+)$/m)?.[1] ?? '');
  const inlineCtaId = /component:\s*cta[\s\S]*?id:\s*cta-layanan/.test(frontmatter) ? 'cta-layanan' : '';
  if (Number.isFinite(id)) serviceRecords.set(id, { slug, title, parent, ctaHeading, ctaText, ctaButton, inlineCtaId, available: !draft && active });
}

const serviceBySlug = new Map([...serviceRecords.values()].map((record) => [record.slug, record]));

// URL layanan mengikuti rantai parent: pilar -> anak -> topik.
function serviceUrlPath(slug) {
  const segments = [slug];
  const seen = new Set([slug]);
  let record = serviceBySlug.get(slug);
  while (record?.parent) {
    if (seen.has(record.parent)) break;
    seen.add(record.parent);
    segments.unshift(record.parent);
    record = serviceBySlug.get(record.parent);
  }
  return `/layanan/${segments.join('/')}/`;
}

for (const { contentDir, distDir, relatedType, pageType } of contentSources) {
  for (const file of await markdownFiles(contentDir)) {
  const label = relative(process.cwd(), file);
  const source = await readFile(file, 'utf8');
  const frontmatter = source.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';

  if (/^draft:\s*["']?true["']?\s*$/m.test(frontmatter)) {
    skipped++;
    continue;
  }

  const slug = unquote(frontmatter.match(/^slug:\s*(.+)$/m)?.[1] ?? path.basename(file, '.md'));
  const serviceRecord = pageType === 'service' ? serviceRecords.get(Number(frontmatter.match(/^id:\s*(\d+)\s*$/m)?.[1])) : undefined;
  const servicePath = pageType === 'service' ? serviceUrlPath(serviceRecord?.slug ?? slug) : `/${distDir}/${slug}/`;
  const outputPath = servicePath.slice(1);
  const htmlPath = path.join(distRoot, outputPath, 'index.html');

  let html;
  try {
    html = await readFile(htmlPath, 'utf8');
  } catch {
    errors.push(label + ': halaman terbit tidak ditemukan di "' + outputPath + 'index.html"');
    continue;
  }

  checked++;
  const relatedTypeValue = unquote(frontmatter.match(/^relatedType:\s*(.+)$/m)?.[1] ?? '');
  const relatedId = Number(frontmatter.match(/^relatedId:\s*(\d+)\s*$/m)?.[1]);
  const related = relatedType && relatedTypeValue === relatedType ? serviceRecords.get(relatedId) : undefined;
  const ctaId = pageType === 'service' && serviceRecord?.inlineCtaId ? 'cta-kontekstual-layanan' : 'cta-layanan';
  const ctaSection = html.match(new RegExp(`<section\\b[^>]*\\bid="${ctaId}"[^>]*>[\\s\\S]*?<\\/section>`));
  if (!ctaSection) {
    errors.push(label + ': CTA footer dengan id="cta-layanan" tidak ditemukan');
  } else {
    const ctaHtml = ctaSection[0];
    const expectedHeading = pageType === 'service'
      ? serviceRecord?.ctaHeading ?? ui.contextualCta.heading.replace('{service}', serviceRecord?.title ?? '')
      : related?.available
        ? related.ctaHeading ?? ui.contextualCta.heading.replace('{service}', related.title)
        : distDir === 'panduan' ? ui.guide.ctaHeading : ui.article.ctaHeading;
    const expectedText = pageType === 'service'
      ? serviceRecord?.ctaText ?? ui.contextualCta.text.replaceAll('{service}', serviceRecord?.title ?? '')
      : related?.available
        ? related.ctaText ?? ui.contextualCta.text.replaceAll('{service}', related.title)
        : distDir === 'panduan' ? ui.guide.ctaText : ui.article.ctaText;
    const expectedButton = pageType === 'service'
      ? serviceRecord?.ctaButton ?? ui.contextualCta.button
      : related?.available
        ? related.ctaButton ?? ui.contextualCta.button
        : distDir === 'panduan' ? ui.guide.ctaButton : ui.article.ctaButton;
    const expectedHref = pageType === 'service'
      ? servicePath
      : related?.available ? serviceUrlPath(related.slug) : '/layanan/';

    if (!ctaHtml.includes(`href="${expectedHref}"`)) {
      errors.push(label + ': tautan CTA seharusnya menuju "' + expectedHref + '"');
    }
    const visibleCtaText = toVisibleText(ctaHtml);
    for (const expectedTextValue of [expectedHeading, expectedText, expectedButton]) {
      if (expectedTextValue && !visibleCtaText.includes(expectedTextValue)) {
        errors.push(label + ': CTA tidak memuat teks yang diharapkan: "' + expectedTextValue + '"');
      }
    }
  }

  if (distDir === 'artikel') {
    const inlineCta = html.match(/<div\b[^>]*\bclass="guide-cta\b[\s\S]*?<a\b[^>]*href="https:\/\/wa\.me[^"]*"[^>]*>[\s\S]*?<\/a>/);
    if (!inlineCta) {
      errors.push(label + ': CTA dalam artikel (guide-cta) dengan tombol WhatsApp tidak ditemukan');
    } else {
      const inlineHtml = inlineCta[0];
      const expectedInline = related?.available
        ? {
          heading: related.ctaHeading ?? ui.contextualCta.heading.replace('{service}', related.title),
          text: related.ctaText ?? ui.contextualCta.text.replaceAll('{service}', related.title),
          button: related.ctaButton ?? ui.contextualCta.button,
          href: serviceUrlPath(related.slug),
        }
        : { heading: ui.article.ctaHeading, text: ui.article.ctaText, button: ui.article.ctaButton, href: '/layanan/' };
      if (!inlineHtml.includes(`href="${expectedInline.href}"`)) {
        errors.push(label + ': tautan CTA dalam artikel seharusnya menuju "' + expectedInline.href + '"');
      }
      const inlineVisible = toVisibleText(inlineHtml);
      for (const value of [expectedInline.heading, expectedInline.text, expectedInline.button]) {
        if (!inlineVisible.includes(value)) errors.push(label + ': CTA dalam artikel tidak memuat teks yang diharapkan: "' + value + '"');
      }
    }
  }

  const visibleText = toVisibleText(html);
  // Terima dua gaya YAML yang valid: block style (`heading: nilai`) dan
  // flow/JSON style (`"heading": "nilai",`). Keduanya dirender oleh Astro.
  const headings = uniqueMarkers(frontmatter, /^\s+"?(?:heading|title)"?\s*:\s*(.+?)\s*,?\s*$/gm);
  const paragraphs = uniqueMarkers(frontmatter, /^\s+"?text"?\s*:\s*(.+?)\s*,?\s*$/gm);
  const markers = headings.length > 0 ? headings : paragraphs;

  if (markers.length === 0) {
    errors.push(label + ': tidak ada penanda isi (heading/title/teks paragraf) di frontmatter blocks; periksa struktur frontmatter');
    continue;
  }

  const missing = markers.filter((marker) => !visibleText.includes(marker));
  if (missing.length > 0) {
    const kind = headings.length > 0 ? 'heading/title blok' : 'teks paragraf blok';
    errors.push(
      label + ': ' + missing.length + ' dari ' + markers.length + ' ' + kind + ' tidak muncul di halaman terbit, ' +
      'mis. ' + missing.slice(0, 3).map((item) => '"' + item + '"').join(', ') +
      '. Konten terbit tanpa seluruh isinya, biasanya karena frontmatter terpotong atau blocks kosong',
    );
  }
}
}

if (errors.length) {
  console.error('Article content output check failed: ' + errors.length + ' issue(s) across ' + checked + ' published article/guide pages.\n');
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log('Article content output check passed: ' + checked + ' published article/guide pages render their block content' + (skipped > 0 ? ' (' + skipped + ' draft file(s) skipped)' : '') + '.');
}

function uniqueMarkers(frontmatter, pattern) {
  const markers = [];
  for (const match of frontmatter.matchAll(pattern)) {
    const value = unquote(match[1]);
    if (value && !markers.includes(value)) markers.push(value);
  }
  return markers;
}

function unquote(value) {
  const trimmed = value.trim();
  if ((trimmed.startsWith('"') && trimmed.endsWith('"')) || (trimmed.startsWith("'") && trimmed.endsWith("'"))) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function toVisibleText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ');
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

function relative(from, to) {
  return path.relative(from, to).split(path.sep).join('/');
}
