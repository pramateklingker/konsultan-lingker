import type { CollectionEntry } from 'astro:content';
import { ui } from '../config/ui.ts';

export type ServiceEntry = CollectionEntry<'services'>;

export function isActiveService(service: ServiceEntry): boolean {
  return !service.data.draft && service.data.status === 'active';
}

export function byServiceOrder(a: ServiceEntry, b: ServiceEntry): number {
  return a.data.order - b.data.order;
}

/** Pilar = layanan tanpa `parent`; anak/topik = layanan dengan `parent`. */
export function isPillar(service: ServiceEntry): boolean {
  return !service.data.parent;
}

/**
 * URL publik mengikuti rantai parent: pilar/anak/topik.
 * Contoh: /layanan/riksa-uji-k3-lingkungan-kerja/faktor-fisika/iklim-kerja/
 * Untuk topik (tiga tingkat), kirim seluruh koleksi `services` agar rantai
 * parent dapat ditelusuri sampai pilar.
 */
export function servicePath(service: ServiceEntry, services?: ServiceEntry[]): string {
  const bySlug = new Map((services ?? []).map((entry) => [entry.data.slug, entry]));
  const segments = [service.data.slug];
  let parentSlug = service.data.parent;
  while (parentSlug) {
    segments.unshift(parentSlug);
    parentSlug = bySlug.get(parentSlug)?.data.parent;
    if (!services && parentSlug) break;
  }
  return `/layanan/${segments.join('/')}/`;
}

/** Breadcrumb layanan: Beranda > Layanan > (Pilar) > (Anak) > Layanan/Topik. */
export function serviceBreadcrumb(service: ServiceEntry, parent?: ServiceEntry | null, services?: ServiceEntry[]) {
  const items = [
    { name: ui.nav.home, path: '/' },
    { name: ui.nav.services, path: '/layanan/' },
  ];
  const bySlug = new Map((services ?? []).map((entry) => [entry.data.slug, entry]));
  const ancestors: ServiceEntry[] = [];
  let current = parent ?? null;
  while (current) {
    ancestors.unshift(current);
    current = current.data.parent ? bySlug.get(current.data.parent) ?? null : null;
  }
  for (const ancestor of ancestors) {
    items.push({ name: ancestor.data.title, path: servicePath(ancestor, services) });
  }
  items.push({ name: service.data.title, path: servicePath(service, services) });
  return items;
}

export type ServiceGroup = { pillar: ServiceEntry; children: ServiceEntry[] };

/** Kelompokkan layanan aktif: tujuh pilar beserta anak-anaknya, terurut `order`. */
export function serviceGroups(services: ServiceEntry[]): ServiceGroup[] {
  const active = services.filter(isActiveService).sort(byServiceOrder);
  return active
    .filter(isPillar)
    .map((pillar) => ({
      pillar,
      children: active.filter((service) => service.data.parent === pillar.data.slug),
    }));
}

/** Daftar seluruh layanan aktif dalam urutan tampil: pilar lalu anaknya. */
export function orderedServices(services: ServiceEntry[]): ServiceEntry[] {
  return serviceGroups(services).flatMap((group) => [group.pillar, ...group.children]);
}

/**
 * Pelanggaran hierarki data yang wajib menggagalkan build:
 * `parent` harus menunjuk layanan aktif, maksimal tiga tingkat (pilar → anak → topik),
 * tanpa siklus, dan slug harus unik.
 */
export function serviceHierarchyErrors(services: ServiceEntry[]): string[] {
  const errors: string[] = [];
  const bySlug = new Map<string, ServiceEntry>();
  for (const service of services) {
    if (bySlug.has(service.data.slug)) errors.push(`slug layanan duplikat: "${service.data.slug}"`);
    bySlug.set(service.data.slug, service);
  }
  for (const service of services) {
    const visited = new Set<string>([service.data.slug]);
    let current = service;
    let depth = 1;
    while (current.data.parent) {
      const parentSlug = current.data.parent;
      if (visited.has(parentSlug)) {
        errors.push(`"${service.data.slug}": siklus parent terdeteksi pada "${parentSlug}"`);
        break;
      }
      const parentService = bySlug.get(parentSlug);
      if (!parentService) {
        errors.push(`"${service.data.slug}": parent "${parentSlug}" tidak ditemukan`);
        break;
      }
      visited.add(parentSlug);
      depth++;
      if (depth > 3) {
        errors.push(`"${service.data.slug}": hierarki layanan melebihi tiga tingkat`);
        break;
      }
      if (!isActiveService(parentService)) {
        errors.push(`"${service.data.slug}": parent "${parentSlug}" tidak aktif`);
        break;
      }
      current = parentService;
    }
  }
  return errors;
}
