# Service DefinedTerm JSON-LD Design

## Intent
Add two glossary definitions to `/layanan/konsultasi-perizinan-lingkungan/` and expose those definitions as Schema.org `DefinedTerm` nodes, while preserving their visible glossary content.

## Goals
- Define “Perizinan Lingkungan” and “Konsultan Perizinan Lingkungan” in the service content using the existing `glossary` block.
- Emit one `DefinedTerm` JSON-LD node per glossary entry on service pages.
- Keep `Service` as the page's main entity; terms are supporting entities.

## Non-goals
- Do not turn the service page intro into a term definition.
- Do not change other service content or add a new schema field/block.
- Do not imply consultants issue or guarantee regulatory approvals.

## Approaches
- Reuse the existing `glossary` block and map its `term`/`definition` entries to `DefinedTerm` (selected: existing schema and visible glossary already model the exact data needed).
- Add a dedicated frontmatter field for definitions (rejected: duplicates existing glossary structure and risks content divergence).
- Convert the page intro (rejected: intro describes the service and is not necessarily a definition).

## Design
Add a `glossary` block to the specified service page with two carefully scoped definitions. Update service JSON-LD assembly to discover glossary blocks and include `DefinedTerm` nodes with stable page-fragment `@id`s, term names, definitions as descriptions, and `inLanguage: id-ID`. Existing `Service`, `FAQPage`, and `HowTo` nodes remain unchanged. Extend SEO output validation to ensure the terms are emitted on this service route.

## Content constraints
The first definition must describe environmental approval/document requirements at a high level without implying there is only one permit type. The second must describe the consultant as a provider of assessment, document preparation, and process assistance; approval authority remains with the relevant government agency, and approval is not guaranteed.
