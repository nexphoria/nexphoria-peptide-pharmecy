# Nexphoria — Project Config

## Project
Premium e-commerce storefront for Nexphoria, a peptide brand.
Aesthetic target: futuristic luxury lab. Clean, precise, high-end,
spec-forward, deeply educational. Restraint over hype.

## Brand (LOCKED — do not alter)
Colors:
- Primary yellow-green: #C9DD69
- Secondary olive: #A4B08A
- Near-black: #010101
- Off-white/cream backgrounds and stone/charcoal neutrals as supporting tones
Fonts:
- Display/headings: Roc Grotesk (Adobe Fonts)
- Body: Neue Haas Grotesk (Adobe Fonts)
Logo suite + chemical/molecular pattern: in ./brand-assets/
Use the chemical pattern as a recurring motif, sparingly.

## Business model (decided 2026-09-29)
Compliant telehealth. Peptide therapies are prescribed by licensed clinicians
(via a white-label telehealth platform partner, TBD) and dispensed by a
US-licensed compounding pharmacy. The site is NOT a research-use-only store.
Strategy + funnel plan: docs/strategy/FUNNEL-PLAN.md

## Voice
- Clinical, educational, precise. Sober luxury, not hype.
- Every treatment page is genuinely informative: mechanism, evidence
  (and its limits), safety, storage/handling, sourcing and testing.
- Never promise outcomes. Describe what the research shows, cite it, and say
  a clinician decides whether a treatment is appropriate.
- Never fabricate people, reviews, ratings, press, stats or partner claims.
  Clinicians, testimonials and numbers appear only when real and verified.
- Aspirational brand storytelling ("Find Your Focus" imagery) is allowed on
  brand/about pages only — not as treatment claims.

## Tech stack
- Next.js (App Router) + TypeScript
- Tailwind CSS
- shadcn/ui for components
- Framer Motion for restrained, premium motion
- Commerce backend: TBD (payments handled separately by owner)

## Rules
- Performance is a feature: target fast loads, optimized images.
- No bloat. Few dependencies, used well.
- Build incrementally. After each major step, stop and summarize.
- Do not assume payment integration — leave commerce backend abstracted.
- Keep the clinical/pharmacy provider behind an abstraction too (partner TBD).
