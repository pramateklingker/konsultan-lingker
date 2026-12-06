# Contextual Service CTA Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the pre-footer CTA contextual to the current service or the service related to an article/guide, with stable `id="cta-layanan"` and optional per-service copy overrides.

**Architecture:** Add optional CTA copy fields to service frontmatter schema and a small shared CTA component that accepts title, text, button label, and href. ServiceLayout passes the current service data; ArticleLayout and GuideLayout pass a valid related service when available and otherwise preserve generic CTA content. The shared component owns the anchor id and visual markup.

**Tech Stack:** Astro 7, TypeScript, Zod content schema, Tailwind CSS; project validation via `npm run build`.

**Spec:** `docs/superpowers/specs/2026-12-06-contextual-service-cta-design.md`

## Global Constraints

- Follow the Frontmatter & Blocks architecture: user-facing text belongs in frontmatter or `src/config/`, never as new hardcoded theme copy.
- Do not introduce unsupported claims about services, accreditations, or parameters.
- Keep existing generic CTA behavior for content without a valid active service relation.
- Required validation gate: `npm run build`.

## Review Focus

- Service lacks CTA overrides: generated CTA must still render contextually from its title and destination.
- Article/guide relation is absent, invalid, draft, inactive, or non-service: generic CTA must remain and must not link to an unavailable service.
- Optional override fields are partially supplied: each omitted field must use its defined generated/config default without rendering blank text.
- Anchor is used from any relevant CTA instance: section must expose the same stable `id="cta-layanan"`.
- Long service title/copy on narrow screens: CTA remains readable and CTA link remains visible.

---

### Task 1: Add service CTA copy overrides and shared CTA component

**Files:**
- Modify: `src/content.config.ts` (service schema)
- Create: `src/components/shared/ContextualCta.astro`
- Modify: `src/layouts/ServiceLayout.astro`

**Interfaces:**
- Produces service optional fields `ctaHeading?: string`, `ctaText?: string`, and `ctaButton?: string`.
- Produces `ContextualCta` props `{ title: string; text: string; buttonLabel: string; href: string }`; component renders one `<section id="cta-layanan">` with provided copy and link.

- [ ] **Step 1: Add a schema-level regression check**

Add an assertion to the existing content schema/build validation path that service records accept all three optional CTA fields and continue to accept records with none. Keep the test in the repo's existing validation mechanism; do not add a new test framework.

- [ ] **Step 2: Run the targeted schema validation and confirm it fails**

Run the narrowest existing validation command that parses service collection data. Expected: failure indicates the new CTA fields are not yet accepted or test expectation is unmet.

- [ ] **Step 3: Add optional CTA fields to the service schema**

Define `ctaHeading`, `ctaText`, and `ctaButton` as optional non-empty strings in `src/content.config.ts`.

- [ ] **Step 4: Implement `ContextualCta.astro`**

Move the current pre-footer CTA markup into this component. Set `id="cta-layanan"`; require all display props; do not add literal user-facing copy in component markup.

- [ ] **Step 5: Wire service page CTA to current service**

Replace the inline section in `ServiceLayout.astro` with `ContextualCta`. Default heading to configured `ui.article.ctaHeading`; default text to `Pelajari layanan ${pageTitle} dan diskusikan kebutuhan lokasi serta sampel Anda bersama tim kami.`; default button to `Lihat layanan terkait`; href is the current service path (`path`). Any supplied service override replaces only its corresponding default.

- [ ] **Step 6: Run targeted validation**

Run the repository's relevant typecheck/schema/build validation; expected result: service schema accepts missing and populated optional overrides and service layout typechecks.

### Task 2: Apply contextual CTA to related articles/guides and verify output

**Files:**
- Modify: `src/layouts/ArticleLayout.astro`
- Modify: `src/layouts/GuideLayout.astro`
- Test/verify: `dist/` output using project scripts; do not commit generated output.

**Interfaces:**
- Consumes: `ContextualCta` props from Task 1 and optional service CTA fields on service records.
- Article/guide with active related service uses service override/default copy, and button href points to `servicePath(related)`; without valid service relation uses existing generic configured copy and `/layanan/` destination.

- [ ] **Step 1: Add output assertions for relation scenarios**

Extend the existing SEO/output checker or add a focused assertion in the repository's existing output validation scripts to check: service page has `id="cta-layanan"` and links to itself; related article/guide has `id="cta-layanan"` and links to related service; unrelated article/guide retains the generic link `/layanan/`.

- [ ] **Step 2: Run the focused output check and confirm it fails before wiring**

Run the targeted output check after building the current tree; expected: the new CTA assertions fail for at least the not-yet-wired paths.

- [ ] **Step 3: Wire `ArticleLayout.astro` to the shared CTA**

Reuse the existing active-service relation lookup. Render related service CTA heading from configured CTA heading, text from service override or contextual default, button from service override or `Lihat layanan terkait`, and href via `servicePath(related)`. If no valid related service, render the existing generic CTA unchanged except for the stable section id.

- [ ] **Step 4: Wire `GuideLayout.astro` to the shared CTA**

Apply the same valid-related-service behavior to guides; preserve existing `GuideCta` behavior where it serves the guide-specific CTA elsewhere in the page, avoiding unrelated changes.

- [ ] **Step 5: Run focused output validation**

Run the new/extended assertions; expected: current service, related article/guide, and generic fallback outputs all pass.

- [ ] **Step 6: Run full project build**

Run `npm run build`; expected: all frontmatter/date/hierarchy checks, typecheck, Astro build, links, SEO, alt, article/guide output, and published-content checks pass.
