# Service DefinedTerm JSON-LD Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add two visible glossary definitions to the environmental-permitting service and emit them as Schema.org `DefinedTerm` nodes.

**Architecture:** Reuse the existing `glossary` block as the single source for both rendered term definitions and JSON-LD. Service rendering maps glossary items into separate `DefinedTerm` nodes with stable fragment IDs, without changing the existing `Service`, `FAQPage`, or `HowTo` nodes.

**Tech Stack:** Astro 7, TypeScript, Markdown frontmatter/Zod, Node.js SEO output validation.

**Spec:** `docs/superpowers/specs/2026-12-07-service-defined-terms-design.md`

## Global Constraints

- Keep `Service` as the page's main entity; terms are supporting entities.
- Do not turn the service page intro into a term definition.
- Do not add a new schema field/block; use the existing `glossary` block.
- Do not imply consultants issue or guarantee regulatory approvals.
- Decisions on environmental approvals remain with the relevant government agency.

## Review Focus

- A service with no glossary block must preserve existing JSON-LD and not emit empty terms; verify build output for the target service only has two terms and no empty node.
- Terms with punctuation/non-ASCII text must still produce valid JSON-LD; validate serialization through the SEO output checker.
- Existing FAQPage/HowTo/Service nodes must remain present; assert all types on target page after build.
- A consultant definition must not imply approval authority or guaranteed outcomes; inspect exact published frontmatter copy.

---

### Task 1: Render glossary items as DefinedTerm nodes on service pages

**Files:**
- Modify: `src/components/shared/ServiceDetail.astro`
- Modify: `scripts/check-seo-output.mjs`
- Modify: `src/content/services/konsultasi-perizinan-lingkungan.md`
- Test: production build output via `scripts/check-seo-output.mjs`

**Interfaces:**
- Consumes existing glossary block items `{ term: string; definition: string }`.
- Produces JSON-LD `DefinedTerm` nodes with `@id` `${serviceUrl}#term-${index + 1}`, `name` from `term`, `description` from `definition`, and `inLanguage: 'id-ID'`.

- [ ] **Step 1: Add target-service content**

Add a `glossary` block to `src/content/services/konsultasi-perizinan-lingkungan.md` with heading `Pengertian istilah` and exactly these entries:

1. `Perizinan Lingkungan` — explain that it is the set of environmental approvals/documents required for a planned or operating activity, with the applicable requirement depending on activity scale, risk, and relevant regulations; avoid presenting it as one single permit.
2. `Konsultan Perizinan Lingkungan` — explain that the consultant helps identify requirements, prepare documents, and assist through review; explicitly state approval decisions belong to the authorized agency and are not guaranteed by the consultant.

- [ ] **Step 2: Add output validation assertion**

Extend `scripts/check-seo-output.mjs` so the target service output must have exactly two `DefinedTerm` objects with names `Perizinan Lingkungan` and `Konsultan Perizinan Lingkungan`, each with a non-empty `description` and `inLanguage: 'id-ID'`. Keep validation scoped to `layanan/konsultasi-perizinan-lingkungan/index.html`.

- [ ] **Step 3: Run checker to verify it fails before implementation**

Run: `node scripts/check-seo-output.mjs`
Expected: fails on the target service because it currently has no `DefinedTerm` nodes.

- [ ] **Step 4: Implement JSON-LD mapping**

In `src/components/shared/ServiceDetail.astro`, find glossary blocks in `service.data.blocks`, flatten their items, and append one `DefinedTerm` node per item to the existing `jsonLd` array. Use stable IDs based on item order (`#term-1`, `#term-2`, ...), map term to `name`, definition to `description`, and set `inLanguage: 'id-ID'`. Leave all existing nodes unchanged.

- [ ] **Step 5: Run full verification**

Run: `npm run build`
Expected: build completes successfully; SEO output checker reports valid JSON-LD and the target service has exactly the two expected `DefinedTerm` nodes plus existing `Service`, `FAQPage`, and `HowTo` nodes.
